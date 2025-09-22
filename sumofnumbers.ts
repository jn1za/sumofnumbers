function sumFor(arr: number[]): number {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function sumWhile(arr: number[]): number {
  let sum = 0;
  let i = 0;
  while (i < arr.length) {
    sum += arr[i];
    i++;
  }
  return sum;
}

function sumRecursion(arr: number[]): number {
  if (arr.length === 0) {
    return 0;
  }
  return (arr[0] + sumRecursion(arr.slice(1)));
}

function sumTheFunctionalWay(arr: number[]): number {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

const ARRAY1 = [1, 2, 3, 4]; // sums to 10
// const ARRAY2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] // sums to 55

console.log(sumFor(ARRAY1));
console.log(sumWhile(ARRAY1));
console.log(sumRecursion(ARRAY1));
console.log(sumTheFunctionalWay(ARRAY1));
