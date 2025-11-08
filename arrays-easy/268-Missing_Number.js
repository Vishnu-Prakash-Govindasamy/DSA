var missingNumber = function (nums) {
  const len = nums.length;
  const sumOfN = (len * (len + 1)) / 2;
  let currentSum = 0;
  for (i = 0; i < len; i++) {
    currentSum += nums[i];
  }

  return sumOfN - currentSum;
};
