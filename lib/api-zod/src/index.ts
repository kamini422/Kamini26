import app from "./app";

const PORT = process.env.PORT || 3001;

// Only start local server outside Vercel/production
if (process.env.VERCEL !== "1") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// This is what Vercel uses as the serverless handler
export default app;
