import dotenv from "dotenv";
dotenv.config();
import express from "express";
import testRoutes from "./routes/testRoutes"
import { startWorker } from "./worker/worker";

const app = express();
startWorker();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use('/api', testRoutes)

app.listen(process.env.PORT, () => {
  console.log("Server Started", process.env.PORT);
});
