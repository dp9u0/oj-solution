/*
 * @lc app=leetcode.cn id=4133 lang=javascript
 *
 * [4133] 最长镜像子序列
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestMirrorSubsequence = function (nums) {
  const n = nums.length;
  const OFF = 1000;
  const R = 2001;
  const W = (n + 1) * R; // 每层大小：(n+1) 个 count × R 个 sum

  // levels[p]: 从元素区间 [p, n) 选 c 个、和为 s+OFF 的可达表（R[p]）
  // levelsL[p]: 从前 p 个元素 [0, p) 选（L[p]）
  const buildLevels = () => {
    const levels = new Array(n + 1);
    levels[n] = new Uint8Array(W);
    levels[n][OFF] = 1;
    for (let p = n - 1; p >= 0; p--) {
      const cur = new Uint8Array(W);
      cur.set(levels[p + 1]);
      const v = nums[p];
      for (let c = n - 1 - p; c >= 0; c--) {
        const base = c * R;
        const next = base + R;
        for (let s = 0; s < R; s++) {
          if (levels[p + 1][base + s]) cur[next + s + v] = 1;
        }
      }
      levels[p] = cur;
    }
    return levels;
  };
  const levelsR = buildLevels();
  const levelsL = (() => {
    const levels = new Array(n + 1);
    levels[0] = new Uint8Array(W);
    levels[0][OFF] = 1;
    for (let p = 1; p <= n; p++) {
      const cur = new Uint8Array(W);
      cur.set(levels[p - 1]);
      const v = nums[p - 1];
      for (let c = p - 1; c >= 0; c--) {
        const base = c * R;
        const next = base + R;
        for (let s = 0; s < R; s++) {
          if (levels[p - 1][base + s]) cur[next + s + v] = 1;
        }
      }
      levels[p] = cur;
    }
    return levels;
  })();

  // 在 L/R 两层中找最大 c 使存在 s：L[c][s] 且 R[c][s]
  const bestPair = (lvL, lvR, maxC) => {
    for (let c = maxC; c >= 1; c--) {
      const base = c * R;
      for (let s = 0; s < R; s++) {
        if (lvL[base + s] && lvR[base + s]) return c;
      }
    }
    return 0;
  };

  let best = 1; // 长度 1 恒为镜像
  for (let p = 0; p <= n; p++) {
    const c = bestPair(levelsL[p], levelsR[p], Math.min(p, n - p));
    if (c > 0) best = Math.max(best, 2 * c);
  }
  for (let m = 0; m < n; m++) {
    const c = bestPair(levelsL[m], levelsR[m + 1], Math.min(m, n - 1 - m));
    if (c > 0) best = Math.max(best, 2 * c + 1);
  }
  return best;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(longestMirrorSubsequence([4, -5, 9, 2, 3, -4]), 5);
  strictEqual(longestMirrorSubsequence([1, 2, 1, 2]), 4);
  strictEqual(longestMirrorSubsequence([1, 2, 3]), 1);
  // 单元素
  strictEqual(longestMirrorSubsequence([7]), 1);
  // 全零：整段都是镜像
  strictEqual(longestMirrorSubsequence([0, 0, 0]), 3);
  // 负数与中间元素的作用
  strictEqual(longestMirrorSubsequence([5, -5, 5]), 3);
  // 两元素镜像当且仅当相等
  strictEqual(longestMirrorSubsequence([-20, 20]), 1);
  strictEqual(longestMirrorSubsequence([20, 20]), 2);

  // 穷举子序列交叉验证
  const brute = (nums) => {
    const n = nums.length;
    let best = 1;
    for (let mask = 1; mask < (1 << n); mask++) {
      const picked = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) picked.push(nums[i]);
      const len = picked.length;
      if (len <= best) continue;
      const half = len >> 1;
      const start2 = len % 2 === 1 ? half + 1 : half;
      let a = 0;
      let b = 0;
      for (let i = 0; i < half; i++) a += picked[i];
      for (let i = start2; i < len; i++) b += picked[i];
      if (a === b) best = len;
    }
    return best;
  };
  let seed = 7;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 25; round++) {
    const len = 1 + rand(11);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(rand(41) - 20);
    strictEqual(longestMirrorSubsequence(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
