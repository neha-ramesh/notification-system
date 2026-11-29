import { Queue } from "./queue";
import { Worker } from "./worker";

const queue = new Queue();
const worker = new Worker(queue);

queue.add("send-email", { to: "user1@example.com" });
queue.add("send-sms", { to: "+10000000001" });
queue.add("send-push", { title: "Hello" });
queue.add("send-email", { to: "user2@example.com" });
queue.add("send-sms", { to: "+10000000002" });

console.log(`📥 ${queue.size()} jobs waiting`);

worker.start();

setTimeout(() => {
  console.log("📨 a late job arrives");
  queue.add("send-push", { title: "Late hello" });
}, 6000);