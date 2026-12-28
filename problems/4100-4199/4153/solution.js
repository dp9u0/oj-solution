/*
 * @lc app=leetcode.cn id=4153 lang=javascript
 *
 * [4153] 最大可达等级
 */

// @lc code=start
/**
 * @param {number} x
 * @param {number} fastRate
 * @param {number} slowRate
 * @param {number} t
 * @return {number}
 */
var maxLevel = function (x, fastRate, slowRate, t) {
  let level = x;
  while (level < 100) {
    const cost = level < 70 ? fastRate : slowRate;
    if (t < cost) break;
    t -= cost;
    level++;
  }
  return level;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-2
  strictEqual(maxLevel(68, 2, 5, 9), 71);
  strictEqual(maxLevel(70, 2, 5, 12), 72);
  // 已满级
  strictEqual(maxLevel(100, 1, 1, 1000), 100);
  // 时间不足以升一级
  strictEqual(maxLevel(50, 3, 9, 2), 50);
  // 恰好用完
  strictEqual(maxLevel(69, 1, 1, 3), 72);
  // 拐点在 70：69->70 快、70->71 慢
  strictEqual(maxLevel(69, 2, 10, 12), 71);

  console.log('All local tests passed.');
}
