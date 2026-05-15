import { Router, type IRouter } from "express";
import { db, feedbackTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { CreateFeedbackBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/feedback", async (req, res) => {
  try {
    const rows = await db.select().from(feedbackTable).orderBy(desc(feedbackTable.createdAt));
    const data = rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
    res.json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch feedback");
    res.status(500).json({ error: "Failed to fetch feedback" });
  }
});

router.post("/feedback", async (req, res) => {
  const parsed = CreateFeedbackBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  try {
    const [row] = await db.insert(feedbackTable).values(parsed.data).returning();
    res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to create feedback");
    res.status(500).json({ error: "Failed to create feedback" });
  }
});

export default router;
