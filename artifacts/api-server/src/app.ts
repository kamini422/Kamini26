import express, { type Express } from "express";
import cors from "cors";
import pinoHttpModule from "pino-http";
import type { Request } from "express";
import router from "./routes";
import { logger } from "./lib/logger";

const pinoHttp = pinoHttpModule.default || pinoHttpModule;

const app: Express = express();

// Configure pino-http middleware with logging
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req: Request) {
        return {
          method: req.method,
          url: req.url,
        };
      },
    },
  })
);

// Core middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", router);

export default app;
