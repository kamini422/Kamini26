import express, { type Express } from "express";
import cors from "cors";
import pinoHttpModule from "pino-http" 
import type { Request } from "express";
import router from "./routes";
import { logger } from "./lib/logger";

const pinoHttp =
  (pinoHttpModule as any).default || pinoHttpModul

const app: Express = express();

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
  }) as any
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(pinoHttp())
app.use("/api", router);

export default app;
