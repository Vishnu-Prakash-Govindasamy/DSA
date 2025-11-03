function countDigits(num) {
  if (num === 0) return 1;
  num = Math.abs(num);
  let digitsCount = 0;
  while (num > 0) {
    digitsCount++;
    num = Math.floor(num / 10);
  }
  return digitsCount;
}

let num = -768767;
console.log(countDigits(num));
