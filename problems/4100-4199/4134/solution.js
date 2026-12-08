/*
 * @lc app=leetcode.cn id=4134 lang=javascript
 *
 * [4134] K 步数组模拟
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
  const n = nums.length;
  let cur = nums.slice();
  for (let step = 0; step < k; step++) {
    const next = cur.slice();
    for (let i = 0; i < n; i++) {
      if (i > 0 && cur[i] > cur[i - 1]) next[i] += 1;
      if (i < n - 1 && cur[i] <= cur[i + 1]) next[i] -= 1;
    }
    cur = next;
  }
  return cur;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual, deepStrictEqual } = require('assert');

  // 示例 1-2
  deepStrictEqual(simulateArray([3, 1, 2, 4, 2], 1), [3, 0, 2, 5, 2]);
  deepStrictEqual(simulateArray([1, 1, 2, 2], 2), [-1, -1, 2, 2]);
  // 手算用例：[1,2] 一步 -> [0,3]；[2,1,2] 一步 -> [2,0,3]
  deepStrictEqual(simulateArray([1, 2], 1), [0, 3]);
  deepStrictEqual(simulateArray([2, 1, 2], 1), [2, 0, 3]);
  // 两元素递减：两规则都不触发，保持不变
  deepStrictEqual(simulateArray([2, 1], 5), [2, 1]);
  // 不修改入参
  const input = [3, 1, 2];
  simulateArray(input, 3);
  deepStrictEqual(input, [3, 1, 2]);

  console.log('All local tests passed.');
}
