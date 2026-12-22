/*
 * @lc app=leetcode.cn id=4151 lang=javascript
 *
 * [4151] 子数组极值比之和 IV
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  const n = nums.length;
  let maxVal = 0;
  for (const x of nums) if (x > maxVal) maxVal = x;

  // 严格更小的前驱/后继
  const prevLess = new Int32Array(n).fill(-1);
  const nextLess = new Int32Array(n).fill(n);
  const stk = [];
  for (let i = 0; i < n; i++) {
    while (stk.length && nums[stk[stk.length - 1]] > nums[i]) stk.pop();
    prevLess[i] = stk.length ? stk[stk.length - 1] : -1;
    stk.push(i);
  }
  stk.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (stk.length && nums[stk[stk.length - 1]] > nums[i]) stk.pop();
    nextLess[i] = stk.length ? stk[stk.length - 1] : n;
    stk.push(i);
  }

  // t = 1：mn=x 的子数组 mx >= x 恒成立，count = total
  let ans = 0;
  for (let i = 0; i < n; i++) ans += (i - prevLess[i]) * (nextLess[i] - i);

  // DSU：激活（值 < 阈值）位置与相邻激活位合并，维护连通块左右端
  const parent = new Int32Array(n);
  const compL = new Int32Array(n);
  const compR = new Int32Array(n);
  const active = new Uint8Array(n);
  const find = (x0) => {
    while (parent[x0] !== x0) {
      parent[x0] = parent[parent[x0]];
      x0 = parent[x0];
    }
    return x0;
  };
  const activate = (idx) => {
    active[idx] = 1;
    parent[idx] = idx;
    compL[idx] = idx;
    compR[idx] = idx;
    if (idx > 0 && active[idx - 1]) {
      const r = find(idx - 1);
      compL[idx] = Math.min(compL[idx], compL[r]);
      compR[idx] = Math.max(compR[idx], compR[r]);
      parent[r] = idx;
    }
    if (idx + 1 < n && active[idx + 1]) {
      const r = find(idx + 1);
      compL[idx] = Math.min(compL[idx], compL[r]);
      compR[idx] = Math.max(compR[idx], compR[r]);
      parent[r] = idx;
    }
  };

  // 查询 (t·x, i)，t >= 2；打包 T*100000 + i 升序排序
  const queries = [];
  for (let i = 0; i < n; i++) {
    const tmax = Math.floor(maxVal / nums[i]);
    for (let t = 2; t <= tmax; t++) queries.push(t * nums[i] * 100000 + i);
  }
  queries.sort((a, b) => a - b);

  const byVal = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b]);
  let ptr = 0;
  for (const packed of queries) {
    const T = Math.floor(packed / 100000);
    const i = packed % 100000;
    while (ptr < n && nums[byVal[ptr]] < T) activate(byVal[ptr++]);
    const x = nums[i];
    void x;
    const Lmin = prevLess[i] + 1;
    const Rmax = nextLess[i] - 1;
    const root = find(i);
    const blocked =
      (i - Math.max(compL[root], Lmin) + 1) * (Math.min(compR[root], Rmax) - i + 1);
    ans += (i - prevLess[i]) * (nextLess[i] - i) - blocked;
  }
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(extremumRatioSum([2, 5, 3]), 8);
  strictEqual(extremumRatioSum([2, 10]), 7);
  strictEqual(extremumRatioSum([1]), 1);
  // 单调递增：[1]:1 [2]:1 [3]:1 [4]:1 [1,2]:2 [2,3]:1 [3,4]:1 [1,2,3]:3 [2,3,4]:2 [1..4]:4 => 17
  strictEqual(extremumRatioSum([1, 2, 3, 4]), 17);
  // [3]:1 [1]:1 [2]:1 [3,1]:3 [1,2]:2 [3,1,2]:3 => 11
  strictEqual(extremumRatioSum([3, 1, 2]), 11);

  // O(n^2) 暴力交叉验证（互不相同随机数组）
  const brute = (nums) => {
    let total = 0;
    for (let l = 0; l < nums.length; l++) {
      let mn = Infinity;
      let mx = -Infinity;
      for (let r = l; r < nums.length; r++) {
        mn = Math.min(mn, nums[r]);
        mx = Math.max(mx, nums[r]);
        total += Math.floor(mx / mn);
      }
    }
    return total;
  };
  let seed = 141;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 150; round++) {
    const pool = Array.from({ length: 60 }, (_, i) => i + 1);
    const len = 1 + rand(40);
    const nums = [];
    for (let i = 0; i < len; i++) {
      const pick = rand(pool.length);
      nums.push(pool[pick]);
      pool.splice(pick, 1);
    }
    strictEqual(extremumRatioSum(nums), brute(nums), `round ${round}: ${nums}`);
  }

  // 大规模排列性能与稳定性：1..100000 排列
  const perm = Array.from({ length: 100000 }, (_, i) => i + 1);
  const big = extremumRatioSum(perm);
  strictEqual(big > 0, true);
  strictEqual(extremumRatioSum(perm.slice().reverse()), big); // 反转不改统计

  console.log('All local tests passed.');
}
