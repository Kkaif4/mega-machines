import Redis from "ioredis";

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

let redis: Redis | null = null;
let redisAvailable = false;

const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

if (!isBuildPhase) {
  try {
    const options = {
      connectTimeout: 1000,          // 1 second connection timeout
      maxRetriesPerRequest: 0,       // Do not queue commands if connection fails
      lazyConnect: true,             // Do not connect immediately on creation
      retryStrategy: () => null,     // Do not retry connection if it fails
    };

    const globalWithRedis = global as typeof globalThis & {
      _redisClient?: Redis;
    };

    if (process.env.NODE_ENV === "development") {
      if (!globalWithRedis._redisClient) {
        globalWithRedis._redisClient = new Redis(redisUrl, options);
      }
      redis = globalWithRedis._redisClient;
    } else {
      redis = new Redis(redisUrl, options);
    }

    redis.on("connect", () => {
      redisAvailable = true;
      console.log("Redis connected successfully.");
    });

    redis.on("error", (err) => {
      redisAvailable = false;
      console.warn("Redis connection error or unavailable:", err.message);
    });
    
    // Try to trigger connection asynchronously
    redis.connect().catch((err) => {
      redisAvailable = false;
      console.warn("Redis lazy connection failed:", err.message);
    });
  } catch (error) {
    console.error("Failed to initialize Redis client:", error);
  }
} else {
  console.log("Bypassing Redis client initialization during Next.js build phase.");
}

export { redis };

export async function getCached<T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttlSeconds = 300
): Promise<T> {
  // Graceful fallback if Redis client is not initialized or not available
  if (!redis || !redisAvailable) {
    return await fetchFn();
  }

  try {
    const cached = await redis.get(key);
    if (cached) {
      return JSON.parse(cached) as T;
    }
  } catch (err: any) {
    console.warn(`Redis get failed for key ${key}, falling back to database:`, err.message);
  }

  const freshData = await fetchFn();

  try {
    await redis.set(key, JSON.stringify(freshData), "EX", ttlSeconds);
  } catch (err: any) {
    console.warn(`Redis set failed for key ${key}:`, err.message);
  }

  return freshData;
}

export async function invalidateCache(key: string): Promise<void> {
  if (!redis || !redisAvailable) return;
  try {
    await redis.del(key);
  } catch (err: any) {
    console.warn(`Redis del failed for key ${key}:`, err.message);
  }
}
