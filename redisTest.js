import IORedis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const redis = new IORedis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null,
    tls: {},
});

redis.set("test", "hello");
redis.get("test").then(console.log);
