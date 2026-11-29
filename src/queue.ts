import { randomUUID } from "node:crypto";

//create a job with id, type, payload
export type Job = {
  id: string;
  type: string;
  payload: unknown;
};

export class Queue {
    //jobs is an array
  private jobs: Job[] = [];

  //add is a fucn with 2 parameters and 1 string return type. 
  // it pushes a job into the array and return the id
  add(type: string, payload: unknown): string {
    const job: Job = { id: randomUUID(), type, payload };
    this.jobs.push(job);
    return job.id;
  }
  // returns the first element of an array 
  next(): Job | undefined {
    return this.jobs.shift(); //shift() removes the element 0
  }

  size(): number {
    return this.jobs.length; //returns the length of the array
  }
}