import app from "./app";
const PORT = process.env.PORT || 3001;
if (process.env.VERCEL !== "1"){ app.listen(PORT, () => {console.log(`server running on port ${PORT}`); }); }
export default app;
