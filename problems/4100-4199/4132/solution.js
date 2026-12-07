/*
 * @lc app=leetcode.cn id=4132 lang=javascript
 *
 * [4132] 重新排列有效前缀和
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var rearrangeArray = function (nums, k) {
  const arr = nums.slice().sort((a, b) => a - b);
  const n = arr.length;

  let total = 0;
  for (const x of arr) total += x;
  if (total === k) return [];

  // 前缀和严格递增：找唯一命中 k 的前缀末尾下标
  let hit = -1;
  let prefix = 0;
  for (let i = 0; i < n; i++) {
    prefix += arr[i];
    if (prefix === k) { hit = i; break; }
    if (prefix > k) break;
  }
  if (hit === -1) return arr;

  if (arr[n - 1] !== arr[hit]) {
    [arr[hit], arr[n - 1]] = [arr[n - 1], arr[hit]];
    return arr;
  }
  if (arr[0] !== arr[hit]) {
    [arr[0], arr[n - 1]] = [arr[n - 1], arr[0]];
    return arr;
  }
  // 所有元素相等，任意排列前缀和都命中 k
  return [];
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual, deepStrictEqual, ok } = require('assert');

  const isValid = (perm, k) => {
    let s = 0;
    for (const x of perm) {
      s += x;
      if (s === k) return false;
    }
    return true;
  };

  // 示例 1：返回任意有效排列
  const r1 = rearrangeArray([3, 1, 4, 2], 5);
  ok(isValid(r1, 5), `r1=${r1}`);
  deepStrictEqual(r1.slice().sort((a, b) => a - b), [1, 2, 3, 4]);
  // 示例 2：总和等于 k，无解
  deepStrictEqual(rearrangeArray([1, 2, 3], 6), []);
  // 全相等且命中：无解
  deepStrictEqual(rearrangeArray([2, 2, 2], 6), []);
  // 全相等但不命中：本身有效
  deepStrictEqual(rearrangeArray([2, 2, 2], 5), [2, 2, 2]);
  // 命中且尾部可换
  ok(isValid(rearrangeArray([1, 2, 3, 4], 3), 3));
  // 命中且尾部全等、首元素更小（走首尾交换分支）
  deepStrictEqual(rearrangeArray([1, 3, 3, 3], 4), [3, 3, 3, 1]);
  // 单元素命中 => 总和命中，无解
  deepStrictEqual(rearrangeArray([7], 7), []);
  // 单元素不命中
  deepStrictEqual(rearrangeArray([7], 3), [7]);

  // 穷举全排列交叉验证（n ≤ 6）
  const perms = (arr) => {
    if (arr.length <= 1) return [arr];
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const rest = arr.slice(0, i).concat(arr.slice(i + 1));
      for (const p of perms(rest)) out.push([arr[i], ...p]);
    }
    return out;
  };
  const bruteExists = (nums, k) => perms(nums).some((p) => isValid(p, k));
  const cases = [
    [[1, 1, 4, 2], 5], [[2, 1, 2, 1], 4], [[5, 5, 5], 15], [[5, 5, 5], 10],
    [[3, 3, 3, 1], 7], [[1, 1, 1, 1], 2], [[4, 2, 2], 8], [[6, 1, 2], 9],
    [[1, 2, 3, 4, 5], 5], [[1, 2, 3, 4, 5], 15], [[9, 1, 9, 1], 10],
  ];
  for (const [nums, k] of cases) {
    const r = rearrangeArray(nums.slice(), k);
    if (bruteExists(nums, k)) {
      ok(r.length > 0 && isValid(r, k), `case ${nums} k=${k} -> ${r}`);
      deepStrictEqual(r.slice().sort((a, b) => a - b), nums.slice().sort((a, b) => a - b), `case ${nums}`);
    } else {
      deepStrictEqual(r, [], `case ${nums} k=${k} should be empty`);
    }
  }

  console.log('All local tests passed.');
}
