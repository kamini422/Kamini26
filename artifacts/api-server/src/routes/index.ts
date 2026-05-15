import { Router, type IRouter } from "express";
import healthRouter from "./health";
import feedbackRouter from "./feedback";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(feedbackRouter);
router.use(contactRouter);

export default router;
