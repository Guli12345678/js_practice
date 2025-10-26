function deepSum(arr) {
  let sum = 0;

  arr.forEach((item) => {
    if (Array.isArray(item)) {
      sum += deepSum(item);
    } else {
      sum += item;
    }
  });

  return sum;
}
console.log(deepSum([1, [2, [3, 4]], 5]));

function arrayDepth(arr) {
  if (!Array.isArray(arr)) return 0;

  let max = 0;

  for (let item of arr) {
    let depth = arrayDepth(item);
    if (depth > max) {
      max = depth;
    }
  }

  return 1 + max;
}

console.log(arrayDepth([1, [2, [3, [4]]]]));
console.log(arrayDepth([1, 2, 3]));
