import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttpModule from "pino-http";
import { randomUUID } from "crypto";
import router from "./routes";
import { logger } from "./lib/logger";

const pinoHttp = pinoHttpModule.default || pinoHttpModule;

const app: Express = express();

// Request ID middleware for tracing
app.use((req: Request, res: Response, next: NextFunction) => {
  (req as any).id = randomUUID();
  next();
});

// Configure pino-http middleware with logging
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req: Request) {
        return {
          id: (req as any).id,
          method: req.method,
          url: req.url,
          remoteAddress: req.ip,
        };
      },
      res(res: any) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  })
);

// Core middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api", router);

// 404 handler
app.use((req: Request, res: Response) => {
  logger.warn({ method: req.method, url: req.url }, "Not Found");
  res.status(404).json({ error: "Not Found" });
});

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err, "Unhandled error");
  res.status(err.status || 500).json({
    error:
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
  });
});

export default app;
