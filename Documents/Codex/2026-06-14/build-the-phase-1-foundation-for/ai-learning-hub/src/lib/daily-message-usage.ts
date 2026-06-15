import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const DAILY_MESSAGE_LIMIT = 25;

export type DailyUsageRecord = {
  userId: string;
  usageDate: string;
  messageCount: number;
  updatedAt: string;
};

export type DailyUsageSnapshot = {
  userId: string;
  usageDate: string;
  messageCount: number;
  dailyLimit: number;
  remaining: number;
};

export interface DailyMessageUsageRepository {
  getDailyUsage(userId: string, usageDate: string): Promise<DailyUsageSnapshot>;
  incrementDailyUsage(userId: string, usageDate: string): Promise<DailyUsageSnapshot>;
}

type DailyUsageStore = Map<string, DailyUsageRecord>;

const globalDailyUsageStore = globalThis as typeof globalThis & {
  __aiLearningHubDailyUsageStore?: DailyUsageStore;
};

const usageStore =
  globalDailyUsageStore.__aiLearningHubDailyUsageStore ??
  new Map<string, DailyUsageRecord>();

globalDailyUsageStore.__aiLearningHubDailyUsageStore = usageStore;

const usageFilePath = path.join(
  process.cwd(),
  ".next",
  "cache",
  "ai-learning-hub-daily-message-usage.json"
);

export const dailyUsageSqlSchema = `
CREATE TABLE daily_message_usage (
  user_id TEXT NOT NULL,
  usage_date DATE NOT NULL,
  message_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, usage_date)
);
`.trim();

export function getUtcUsageDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function getUsageKey(userId: string, usageDate: string) {
  return `${userId}:${usageDate}`;
}

function toSnapshot(record: DailyUsageRecord): DailyUsageSnapshot {
  return {
    userId: record.userId,
    usageDate: record.usageDate,
    messageCount: record.messageCount,
    dailyLimit: DAILY_MESSAGE_LIMIT,
    remaining: Math.max(DAILY_MESSAGE_LIMIT - record.messageCount, 0)
  };
}

export class LocalDailyMessageUsageRepository implements DailyMessageUsageRepository {
  private hasLoadedFromDisk = false;

  private async loadFromDisk() {
    if (this.hasLoadedFromDisk) {
      return;
    }

    this.hasLoadedFromDisk = true;

    try {
      const rawUsage = await readFile(usageFilePath, "utf8");
      const records = JSON.parse(rawUsage) as DailyUsageRecord[];

      if (!Array.isArray(records)) {
        return;
      }

      for (const record of records) {
        if (
          typeof record.userId === "string" &&
          typeof record.usageDate === "string" &&
          typeof record.messageCount === "number"
        ) {
          usageStore.set(getUsageKey(record.userId, record.usageDate), record);
        }
      }
    } catch {
      // A missing local cache file simply means no messages have been counted yet.
    }
  }

  private async persistToDisk() {
    await mkdir(path.dirname(usageFilePath), { recursive: true });
    await writeFile(
      usageFilePath,
      JSON.stringify(Array.from(usageStore.values()), null, 2),
      "utf8"
    );
  }

  async getDailyUsage(userId: string, usageDate: string) {
    await this.loadFromDisk();

    const key = getUsageKey(userId, usageDate);
    const record =
      usageStore.get(key) ??
      ({
        userId,
        usageDate,
        messageCount: 0,
        updatedAt: new Date().toISOString()
      } satisfies DailyUsageRecord);

    return toSnapshot(record);
  }

  async incrementDailyUsage(userId: string, usageDate: string) {
    await this.loadFromDisk();

    const key = getUsageKey(userId, usageDate);
    const current = usageStore.get(key);
    const nextRecord: DailyUsageRecord = {
      userId,
      usageDate,
      messageCount: (current?.messageCount ?? 0) + 1,
      updatedAt: new Date().toISOString()
    };

    usageStore.set(key, nextRecord);
    await this.persistToDisk();

    return toSnapshot(nextRecord);
  }
}

export const dailyMessageUsageRepository = new LocalDailyMessageUsageRepository();
