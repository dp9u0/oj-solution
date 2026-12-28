/*
 * @lc app=leetcode.cn id=4155 lang=javascript
 *
 * [4155] 按位与等于 GCD 的子数组数目 I
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function (nums) {
  const gcd = (a, b) => {
    while (b) {
      [a, b] = [b, a % b];
    }
    return a;
  };
  // prev: AND 值 a → Map(GCD 值 g → 以 r 结尾且状态为 (a,g) 的子数组数)
  let prev = new Map();
  let ans = 0;
  for (const x of nums) {
    const cur = new Map();
    for (const [a, inner] of prev) {
      const na = a & x;
      let nInner = cur.get(na);
      if (!nInner) {
        nInner = new Map();
        cur.set(na, nInner);
      }
      for (const [g, c] of inner) {
        const ng = gcd(g, x);
        nInner.set(ng, (nInner.get(ng) || 0) + c);
      }
    }
    // 单元素子数组
    let sInner = cur.get(x);
    if (!sInner) {
      sInner = new Map();
      cur.set(x, sInner);
    }
    sInner.set(x, (sInner.get(x) || 0) + 1);
    for (const [a, inner] of cur) {
      const c = inner.get(a);
      if (c) ans += c;
    }
    prev = cur;
  }
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(countSubarrays([2, 6, 3]), 4);
  strictEqual(countSubarrays([1, 3, 7]), 5);
  strictEqual(countSubarrays([4, 4, 4]), 6);
  // 单元素
  strictEqual(countSubarrays([1]), 1);
  // 全相同值
  strictEqual(countSubarrays([2, 2]), 3);
  // AND 为 0 的情形：[1,2] AND=0≠GCD 1
  strictEqual(countSubarrays([1, 2]), 2);
  // 与 O(n^2) 暴力交叉验证（随机小样例）
  {
    const brute = (nums) => {
      let cnt = 0;
      for (let i = 0; i < nums.length; i++) {
        let a = nums[i];
        let g = nums[i];
        if (a === g) cnt++;
        for (let j = i + 1; j < nums.length; j++) {
          a &= nums[j];
          const gcd = (p, q) => {
            while (q) {
              [p, q] = [q, p % q];
            }
            return p;
          };
          g = gcd(g, nums[j]);
          if (a === g) cnt++;
        }
      }
      return cnt;
    };
    let seed = 42;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed;
    };
    for (let trial = 0; trial < 300; trial++) {
      const n = 1 + (rnd() % 10);
      const nums = [];
      for (let i = 0; i < n; i++) nums.push(1 + (rnd() % 30));
      strictEqual(countSubarrays(nums), brute(nums), `mismatch on ${JSON.stringify(nums)}`);
    }
  }

  console.log('All local tests passed.');
}
