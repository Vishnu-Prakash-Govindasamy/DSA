var moveZeroes = function (arr) {
  let x = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[i], arr[x]] = [arr[x], arr[i]];
      x++;
    }
  }
};
