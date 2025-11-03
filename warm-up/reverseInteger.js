// Leetcode - 7

function reverseInteger(num) {
  let numCopy = num;
  let reverse = 0;
  num = Math.abs(num);
  while (num > 0) {
    let lastDigit = num % 10;
    reverse = reverse * 10 + lastDigit;
    num = Math.floor(num / 10);
  }
  if (reverse > 2 ** 31 - 1) return 0;
  return numCopy < 0 ? -reverse : reverse;
}

let num = -12347463;
console.log(reverseInteger(num));
