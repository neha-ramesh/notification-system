import { Queue } from "./queue";

async function main() {
  const queue = new Queue();
  await queue.connect();

  for (let i = 1; i <= 10; i++) {
    const id = await queue.add("send-email", { to: `user${i}@example.com` });
    console.log(`📤 added job ${i} (${id.slice(0, 8)})`);
  }

  console.log(`📥 ${await queue.size()} jobs waiting`);
  await queue.disconnect();
}

main();