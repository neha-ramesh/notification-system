import { createClient } from "redis";
import { randomUUID } from "node:crypto";

export type Job = {
  id: string;
  type: string;
  payload: unknown;
};

const QUEUE_KEY = "jobs";

export class Queue {
  private client = createClient({ url: "redis://localhost:6379" });
  private blockingClient = this.client.duplicate();

  constructor() {
    this.client.on("error", (err) => console.error("Redis error:", err));
    this.blockingClient.on("error", (err) => console.error("Redis error:", err));
  }

  async connect(): Promise<void> {
    await this.client.connect();
    await this.blockingClient.connect();
  }

  async disconnect(): Promise<void> {
    await this.client.quit();
    await this.blockingClient.quit();
  }

  async add(type: string, payload: unknown): Promise<string> {
    const job: Job = { id: randomUUID(), type, payload };
    await this.client.lPush(QUEUE_KEY, JSON.stringify(job));
    return job.id;
  }

  async waitForNext(): Promise<Job> {
    const result = await this.blockingClient.brPop(QUEUE_KEY, 0);
    if (!result) {
      throw new Error("BRPOP returned nothing");
    }
    return JSON.parse(result.element) as Job;
  }

  async size(): Promise<number> {
    return this.client.lLen(QUEUE_KEY);
  }
}