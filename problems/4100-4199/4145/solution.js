/*
 * @lc app=leetcode.cn id=4145 lang=javascript
 *
 * [4145] 统计恰好两端等值子数组数目
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function (nums) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  let ans = 0;
  for (const m of freq.values()) ans += m - 1; // 每值贡献相邻出现对 m-1 个
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(countSubarrays([1, 2, 1, 2, 1]), 3);
  strictEqual(countSubarrays([2, 2, 2]), 2);
  strictEqual(countSubarrays([1, 2, 3]), 0);
  // 单元素
  strictEqual(countSubarrays([5]), 0);
  // 中间隔值不影响相邻出现对，但跨对无效：1×4 次 + 9×3 次 => 3+2 = 5
  strictEqual(countSubarrays([1, 9, 1, 9, 1, 9, 1]), 5);
  // 全同值：n-1 个相邻对
  strictEqual(countSubarrays([4, 4, 4, 4, 4]), 4);

  // 暴力：逐子数组统计首尾值出现次数
  const brute = (nums) => {
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] !== nums[j]) continue;
        let occur = 0;
        for (let t = i; t <= j; t++) if (nums[t] === nums[i]) occur++;
        if (occur === 2) count++;
      }
    }
    return count;
  };
  let seed = 91;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 1 + rand(25);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(4));
    strictEqual(countSubarrays(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
