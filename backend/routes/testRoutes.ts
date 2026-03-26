import { Router } from "express";
import redis from "../config/redis.js";

const router = Router();

router.post("/start-test", async (req, res) => {
  const currentTime = Math.floor(Date.now() / 1000);
  const endTime = currentTime + Number(process.env.TOTALTIME);
  const userId = req.body.userId;
  console.log(currentTime, endTime);

  await redis.zadd("test_expiry", endTime, userId);

  await redis.zadd("test_events", endTime - 30, `${userId}_30sec`);
  await redis.zadd("test_events", endTime - 10, `${userId}_10sec`);
  await redis.zadd("test_events", endTime, `${userId}_end`);

  res.json({ message: "Test started", endTime });
});
export default router;
