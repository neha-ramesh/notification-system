/*Option A: the function keyword

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
Option B: a const holding an arrow function

const sleep = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
}; */

