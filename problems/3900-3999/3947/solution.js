/*
 * @lc app=leetcode.cn id=3947 lang=javascript
 *
 * [3947] 购买最多物品数目 II
 */

// @lc code=start
/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function(items, budget) {
  const n = items.length;
  const factorCount = new Array(n + 1).fill(0);
  let minPrice = Infinity;
  for (const [factor, price] of items) {
    factorCount[factor]++;
    if (price < minPrice) minPrice = price;
  }

  // gain[f]: 购买一份因子为 f 的物品可免费获得的物品种数上限
  //         = factor 能被 f 整除的物品种数 - 1（排除自身，同因子的其他物品也算）
  const gainOf = new Array(n + 1).fill(0);
  for (let f = 1; f <= n; f++) {
    if (factorCount[f] === 0) continue;
    let g = 0;
    for (let m = f; m <= n; m += f) g += factorCount[m];
    gainOf[f] = g - 1;
  }

  // 边际价值：物品 i 前 gain 份拷贝每份价值 2，之后每份价值 1（总是买最便宜的物品）。
  // 把价值 2 的份额按 (price, gain) 聚合，价格升序批量取。
  const priceGain = new Map();
  for (const [factor, price] of items) {
    if (gainOf[factor] > 0) {
      priceGain.set(price, (priceGain.get(price) || 0) + gainOf[factor]);
    }
  }
  const prices = [...priceGain.keys()].sort((a, b) => a - b);

  let units = 0; // 已选的价值 2 份额数
  let cost = 0;
  for (const price of prices) {
    // 单价达到最便宜价的 2 倍以上时，同样预算买价值 1 的拷贝更划算，增量 <= 0
    if (price >= 2 * minPrice) break;
    const take = Math.min(priceGain.get(price), Math.floor((budget - cost) / price));
    if (take <= 0) break; // 预算不足，更贵的份额更买不起
    units += take;
    cost += take * price;
  }
  return 2 * units + Math.floor((budget - cost) / minPrice);
};
// @lc code=end

// TEST:
if (require.main === module) {
  const assert = (actual, expected, msg) => {
    if (actual !== expected) {
      console.error(`FAIL ${msg}: expected ${expected}, got ${actual}`);
      process.exitCode = 1;
    } else {
      console.log(`PASS ${msg}`);
    }
  };

  assert(maximumSaleItems([[1, 6], [2, 4], [3, 5]], 19), 5, 'example 1');
  assert(maximumSaleItems([[2, 8], [1, 10], [6, 6], [4, 12], [5, 20], [5, 17]], 35), 7, 'example 2');
  assert(maximumSaleItems([[1, 3]], 2), 0, 'budget too small buys nothing');
  assert(maximumSaleItems([[1, 1]], 10), 10, 'single kind, no free items, 10 copies');
  assert(maximumSaleItems([[1, 3], [2, 3], [4, 3], [4, 3]], 12), 8, 'chain 1|2|4: four value-2 units');
  assert(maximumSaleItems([[1, 5], [1, 7]], 20), 5, 'duplicate factors grant each other + one extra copy');
  assert(maximumSaleItems([[1, 2], [2, 3]], 8), 5, 'extra copies of cheapest item beyond its gain');
  assert(maximumSaleItems([[2, 10], [4, 3], [1, 7], [1, 7]], 12), 4, 'value-2 slots priced >= 2*minPrice are skipped');
  assert(maximumSaleItems([[1, 1], [2, 1]], 1000000000), 1000000001, 'large budget smoke test');
}
