import express from "express";
import cors from "cors";
import schemesRouter from "./routes/schemes";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/schemes", schemesRouter);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
