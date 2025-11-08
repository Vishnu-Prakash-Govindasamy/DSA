var maxProfit = function (prices) {
  let minBuy = prices[0];
  let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    let currentProfit = prices[i] - minBuy;
    if (currentProfit > profit) {
      profit = currentProfit;
    }
    if (prices[i] < minBuy) {
      minBuy = prices[i];
    }
  }
  return profit;
};
