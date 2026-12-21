/*
 * @lc app=leetcode.cn id=4147 lang=javascript
 *
 * [4147] 子数组极值比之和 II
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  const n = nums.length;
  const sumMX = new Float64Array(4 * n);
  const sumInv = new Float64Array(4 * n); // Σ 1/mn
  const sumR = new Float64Array(4 * n); // Σ mx·(1/mn)
  const lzMX = new Float64Array(4 * n).fill(NaN); // NaN = 无懒标记
  const lzMN = new Float64Array(4 * n).fill(NaN);

  const applyMX = (node, len, v) => {
    sumMX[node] = v * len;
    sumR[node] = Number.isNaN(lzMN[node]) ? v * sumInv[node] : (v * len) / lzMN[node];
    lzMX[node] = v;
  };
  const applyMN = (node, len, w) => {
    sumInv[node] = len / w;
    sumR[node] = sumMX[node] / w;
    lzMN[node] = w;
  };
  const pushDown = (node, lenL, lenR) => {
    if (!Number.isNaN(lzMX[node])) {
      applyMX(node * 2, lenL, lzMX[node]);
      applyMX(node * 2 + 1, lenR, lzMX[node]);
      lzMX[node] = NaN;
    }
    if (!Number.isNaN(lzMN[node])) {
      applyMN(node * 2, lenL, lzMN[node]);
      applyMN(node * 2 + 1, lenR, lzMN[node]);
      lzMN[node] = NaN;
    }
  };
  const update = (node, lo, hi, ql, qr, isMX, v) => {
    if (qr < lo || hi < ql) return;
    if (ql <= lo && hi <= qr) {
      const len = hi - lo + 1;
      if (isMX) applyMX(node, len, v);
      else applyMN(node, len, v);
      return;
    }
    const mid = (lo + hi) >> 1;
    pushDown(node, mid - lo + 1, hi - mid);
    update(node * 2, lo, mid, ql, qr, isMX, v);
    update(node * 2 + 1, mid + 1, hi, ql, qr, isMX, v);
    sumMX[node] = sumMX[node * 2] + sumMX[node * 2 + 1];
    sumInv[node] = sumInv[node * 2] + sumInv[node * 2 + 1];
    sumR[node] = sumR[node * 2] + sumR[node * 2 + 1];
  };

  const maxSeg = []; // [v, lo, hi]：l ∈ [lo, hi] 的 mx(l) = v
  const minSeg = [];
  let total = 0;
  for (let r = 0; r < n; r++) {
    const x = nums[r];
    // 激活新左端点 l = r：mx = mn = x
    update(1, 0, n - 1, r, r, true, x);
    update(1, 0, n - 1, r, r, false, x);
    // mx 段弹出：值 <= x 的左端点区间被覆盖为 x
    let lo = r;
    while (maxSeg.length && maxSeg[maxSeg.length - 1][0] <= x) {
      const seg = maxSeg.pop();
      update(1, 0, n - 1, seg[1], seg[2], true, x);
      lo = seg[1];
    }
    maxSeg.push([x, lo, r]);
    // mn 段弹出：值 >= x 的左端点区间被覆盖为 x
    lo = r;
    while (minSeg.length && minSeg[minSeg.length - 1][0] >= x) {
      const seg = minSeg.pop();
      update(1, 0, n - 1, seg[1], seg[2], false, x);
      lo = seg[1];
    }
    minSeg.push([x, lo, r]);
    total += sumR[1];
  }
  return total;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const assert = require('assert');
  const close = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));

  // 示例 1-3
  assert.ok(close(extremumRatioSum([1, 3, 2]), 10.5));
  assert.ok(close(extremumRatioSum([3, 7]), 1 + 7 / 3 + 1));
  assert.ok(close(extremumRatioSum([6, 6, 6, 6, 6]), 15));
  // 全同值大数组：每个子数组比值 1，总数 n(n+1)/2
  const n1 = 50000;
  assert.ok(close(extremumRatioSum(new Array(n1).fill(7)), (n1 * (n1 + 1)) / 2));
  // 严格递增：mx = nums[r]，mn = nums[l]
  const inc = Array.from({ length: 2000 }, (_, i) => i + 1);
  let expect = 0;
  for (let r = 0; r < inc.length; r++) {
    for (let l = 0; l <= r; l++) expect += inc[r] / inc[l];
  }
  assert.ok(close(extremumRatioSum(inc), expect));

  // O(n^2) 暴力交叉验证
  const brute = (nums) => {
    let total = 0;
    for (let l = 0; l < nums.length; l++) {
      let mx = -Infinity;
      let mn = Infinity;
      for (let r = l; r < nums.length; r++) {
        mx = Math.max(mx, nums[r]);
        mn = Math.min(mn, nums[r]);
        total += mx / mn;
      }
    }
    return total;
  };
  let seed = 111;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 120; round++) {
    const len = 1 + rand(120);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(50));
    assert.ok(close(extremumRatioSum(nums), brute(nums)), `round ${round}: len=${len}`);
  }

  console.log('All local tests passed.');
}
