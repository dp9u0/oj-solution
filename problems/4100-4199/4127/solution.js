/*
 * @lc app=leetcode.cn id=4127 lang=javascript
 *
 * [4127] 最大广告牌收益
 */

// @lc code=start
/**
 * @param {number[]} positions
 * @param {number[]} revenue
 * @param {number} gap
 * @param {number} boost
 * @return {number}
 */
var maxRevenue = function (positions, revenue, gap, boost) {
  const n = positions.length;

  // preDp[i]: 只在城市 0..i 中建普通广告牌（两两间距 >= gap）的最大收益
  const preDp = new Array(n);
  let j = -1; // 右侧最近兼容下标
  for (let i = 0; i < n; i++) {
    const limit = positions[i] - gap;
    while (j + 1 < n && positions[j + 1] <= limit) j++;
    const take = revenue[i] + (j >= 0 ? preDp[j] : 0);
    preDp[i] = i > 0 ? Math.max(preDp[i - 1], take) : take;
  }

  // sufDp[i]: 只在城市 i..n-1 中建普通广告牌的最大收益
  const sufDp = new Array(n);
  let jj = n; // 左侧最近兼容下标
  for (let i = n - 1; i >= 0; i--) {
    const limit = positions[i] + gap;
    while (jj - 1 >= 0 && positions[jj - 1] >= limit) jj--;
    const take = revenue[i] + (jj < n ? sufDp[jj] : 0);
    sufDp[i] = i < n - 1 ? Math.max(sufDp[i + 1], take) : take;
  }

  // 不使用数字广告牌
  let best = preDp[n - 1];

  // 枚举数字广告牌位置：两侧广告牌须在 positions[i] ± 2*gap 之外，左右独立
  let left = -1; // positions[left] <= positions[i] - 2*gap 的最大下标
  let right = 0; // positions[right] >= positions[i] + 2*gap 的最小下标
  for (let i = 0; i < n; i++) {
    const limitL = positions[i] - 2 * gap;
    while (left + 1 < n && positions[left + 1] <= limitL) left++;
    const limitR = positions[i] + 2 * gap;
    while (right < n && positions[right] < limitR) right++;
    const leftBest = left >= 0 ? preDp[left] : 0;
    const rightBest = right < n ? sufDp[right] : 0;
    best = Math.max(best, boost * revenue[i] + leftBest + rightBest);
  }
  return best;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(maxRevenue([1, 5, 9], [2, 3, 4], 4, 2), 10);
  strictEqual(maxRevenue([1, 3, 5], [2, 6, 3], 2, 2), 12);
  strictEqual(maxRevenue([1, 3, 5], [2, 3, 2], 2, 2), 7);
  // 单城市：数字更优
  strictEqual(maxRevenue([5], [10], 1, 3), 30);
  // 单城市：2*gap 约束无影响，但 boost=1 时数字与普通等价
  strictEqual(maxRevenue([5], [10], 100000, 1), 10);
  // 相邻城市互斥（gap 大），只能选收益最大者
  strictEqual(maxRevenue([1, 2], [3, 9], 5, 1), 9);

  // 与暴力枚举（子集掩码）交叉验证
  const brute = (positions, revenue, gap, boost) => {
    const n = positions.length;
    let best = 0;
    for (let mask = 0; mask < 1 << n; mask++) {
      const picked = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) picked.push(i);
      // 普通间距约束
      let ok = true;
      for (let a = 0; a < picked.length && ok; a++) {
        for (let b = a + 1; b < picked.length; b++) {
          if (Math.abs(positions[picked[a]] - positions[picked[b]]) < gap) {
            ok = false;
            break;
          }
        }
      }
      if (!ok) continue;
      const base = picked.reduce((sum, i) => sum + revenue[i], 0);
      best = Math.max(best, base);
      // 尝试把其中一个升级为数字广告牌（须与其余广告牌相距 >= 2*gap）
      for (const d of picked) {
        let dOk = true;
        for (const o of picked) {
          if (o !== d && Math.abs(positions[d] - positions[o]) < 2 * gap) {
            dOk = false;
            break;
          }
        }
        if (dOk) best = Math.max(best, base + (boost - 1) * revenue[d]);
      }
    }
    return best;
  };
  strictEqual(maxRevenue([1, 4, 7, 10, 13], [5, 1, 9, 2, 8], 3, 2), brute([1, 4, 7, 10, 13], [5, 1, 9, 2, 8], 3, 2));
  strictEqual(maxRevenue([2, 6, 11, 12, 20], [4, 4, 4, 4, 4], 2, 5), brute([2, 6, 11, 12, 20], [4, 4, 4, 4, 4], 2, 5));
  strictEqual(maxRevenue([3, 4, 5, 6], [1, 2, 3, 4], 10, 4), brute([3, 4, 5, 6], [1, 2, 3, 4], 10, 4));

  console.log('All local tests passed.');
}
