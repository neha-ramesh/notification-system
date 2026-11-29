import { Queue, type Job } from "./queue";

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export class Worker {
  constructor(private queue: Queue, private name: string) {}

  async start(): Promise<void> {
    console.log(`👷 worker ${this.name} started, waiting for jobs...`);

    while (true) {
      const job = await this.queue.waitForNext();
      await this.process(job);
      console.log(`   remaining: ${await this.queue.size()}`);
    }
  }

  private async process(job: Job): Promise<void> {
    const shortId = job.id.slice(0, 8);
    console.log(`▶ [${this.name}] started  ${job.type} (${shortId})`);
    await sleep(500);
    console.log(`✔ [${this.name}] finished ${job.type} (${shortId})`);
  }
}