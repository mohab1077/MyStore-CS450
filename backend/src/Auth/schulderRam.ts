import cron from "node-cron";
import os from "node:os";
import { cache } from "./cacheConfig";

const MAX_MEMORY_PERCENT = 80;

function getContainerMemoryLimit(): number {
  const constrainedMemory = process.constrainedMemory?.();

  // لو Node قدر يقرأ حد الـContainer
  if (constrainedMemory && constrainedMemory > 0) {
    return constrainedMemory;
  }

  // fallback فقط لو الحد غير معروف
  return os.totalmem();
}

export function startCacheMemoryCron(): void {
  cron.schedule("*/5 * * * *", () => {
    const memoryLimit = getContainerMemoryLimit();
    const { rss, heapUsed } = process.memoryUsage();

    const usagePercent = (rss / memoryLimit) * 100;

    const memoryLimitMB = memoryLimit / 1024 / 1024;
    const rssMB = rss / 1024 / 1024;
    const heapUsedMB = heapUsed / 1024 / 1024;

    console.log(
      `[Cache Monitor] Limit: ${memoryLimitMB.toFixed(2)} MB | ` +
      `RSS: ${rssMB.toFixed(2)} MB | ` +
      `Heap: ${heapUsedMB.toFixed(2)} MB | ` +
      `Usage: ${usagePercent.toFixed(2)}%`
    );

    if (usagePercent >= MAX_MEMORY_PERCENT) {
      console.warn(
        `[Cache Monitor] Memory reached ${usagePercent.toFixed(
          2
        )}%. Clearing cache...`
      );

      cache.flushAll();

      console.log("[Cache Monitor] Cache cleared.");
    }
  });
}