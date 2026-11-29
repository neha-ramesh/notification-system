import { Queue, type Job } from "./queue";

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export class Worker {
  constructor(private queue: Queue) {}

  async start(): Promise<void> {
    console.log("👷 worker started");

    while (true) {
      const job = this.queue.next();

      if (!job) {
        console.log("💤 nothing to do...");
        await sleep(1000);
        continue;
      }

      await this.process(job);
      
    }
  }

  private async process(job: Job): Promise<void> {
    const shortId = job.id.slice(0, 8);
    console.log(`▶ started  ${job.type} (${shortId})`);
    await sleep(500);
    console.log(`✔ finished ${job.type} (${shortId})`);
    console.log(`Remaining ${this.queue.size()}`);
  }
}