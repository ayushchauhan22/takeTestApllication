import redis from "../config/redis.js";

export const startWorker = () => {
  console.log("worker Strted");

  setInterval(async () => {
    const currTime = Math.floor(Date.now() / 1000);


    const events = await redis.zrangebyscore("test_events", 0, currTime);
    console.log(events);
    
    for (const event of events) {
      const [userId, type] = event.split("_");

      if (type == "30sec") {
        console.log("30sec left", userId, currTime);
      }

      if (type == "10sec") {
        console.log("10sec left", userId, currTime);
      }

      if (type == "end") {
        console.log("test ended", userId, currTime);        
        await redis.zrem("test_expiry", String(userId));
      }

      
      await redis.zrem("test_events", event);
    }
  }, 1000);
};
