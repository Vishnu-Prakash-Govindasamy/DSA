var findMaxConsecutiveOnes = function (nums) {
  let result = 0;
  let maxSum = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      maxSum++;
    } else {
      result = maxSum > result ? maxSum : result;
      maxSum = 0;
    }
  }
  return maxSum > result ? maxSum : result;
};
