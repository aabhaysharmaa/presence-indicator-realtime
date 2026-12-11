import dotenv from "dotenv";


import { Redis } from "ioredis";
import env from "./env.js";

dotenv.config();


export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: null
});

redis.on("connect", () => {
  console.log("Redis connected");
});

redis.on("error", (error: any) => {
  console.error("Redis error:", error);
});