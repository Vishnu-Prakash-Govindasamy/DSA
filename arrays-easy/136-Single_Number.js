// Using XOR operation
// Has two rules, a ^ a = 0 and a ^ 0 = a

var singleNumber = function (nums) {
  let xor;
  for (let i of nums) {
    xor ^= i;
  }
  return xor;
};

// Using HashMap

var singleNumber = function (nums) {
  let count = new Map();
  for (let i of nums) {
    if (count.has(i)) {
      count.set(i, count.get(i) + 1);
    } else {
      count.set(i, 1);
    }
  }
  for (let [key, value] of count) {
    if (value === 1) {
      return key;
    }
  }
};
