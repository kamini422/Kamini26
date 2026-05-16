import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttpModule from "pino-http";
import { randomUUID } from "crypto";
import router from "./routes";
import { logger } from "./lib/logger";

// Extend Express Request type for request ID
declare global {
  namespace Express {
    interface Request {
      id: string;
    }
  }
}

const pinoHttp = pinoHttpModule.default || pinoHttpModule;
const app: Express = express();

// Constants
const REQUEST_SIZE_LIMIT = process.env.REQUEST_SIZE_LIMIT || "10kb";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";
const NODE_ENV = process.env.NODE_ENV || "development";

// Request ID middleware for tracing
app.use((req: Request, res: Response, next: NextFunction) => {
  req.id = randomUUID();
  next();
});

// Security middleware
app.use(helmet());

// Configure pino-http middleware with logging
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req: Request) {
        return {
          id: req.id,
          method: req.method,
          url: req.url,
          remoteAddress: req.ip,
          userAgent: req.get("user-agent"),
        };
      },
      res(res: Response) {
        return {
          statusCode: res.statusCode,
          responseTime: res.getHeader("x-response-time"),
        };
      },
    },
  })
);

// CORS configuration
const corsOptions = {
  origin: CORS_ORIGIN.split(",").map(o => o.trim()),
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: REQUEST_SIZE_LIMIT }));
app.use(express.urlencoded({ extended: true, limit: REQUEST_SIZE_LIMIT }));

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API routes
app.use("/api", router);

// 404 handler
app.use((req: Request, res: Response) => {
  logger.warn({ method: req.method, url: req.url, id: req.id }, "Not Found");
  res.status(404).json({ error: "Not Found" });
});

// Global error handler (must be last)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  const statusCode = (err as any).status || 500;
  
  logger.error(
    {
      id: req.id,
      error: err.message,
      stack: err.stack,
      method: req.method,
      url: req.url,
    },
    "Unhandled error"
  );
  
  res.status(statusCode).json({
    error:
      NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
    ...(NODE_ENV !== "production" && { requestId: req.id }),
  });
});

export default app;
