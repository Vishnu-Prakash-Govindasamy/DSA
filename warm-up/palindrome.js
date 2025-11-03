// Leetcode - 9

function checkPalindrome(num) {
  if (num < 0) return false;
  let numCopy = num;
  let reverse = 0;
  while (num > 0) {
    let lastDigit = num % 10;
    reverse = reverse * 10 + lastDigit;
    num = Math.floor(num / 10);
  }
  return numCopy === reverse;
}

let num = 5;
console.log(checkPalindrome(num));
