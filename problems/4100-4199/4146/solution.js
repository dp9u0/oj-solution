/*
 * @lc app=leetcode.cn id=4146 lang=javascript
 *
 * [4146] 切换和衰减惩罚下的最大得分 I
 */

// @lc code=start
/**
 * @param {number[][]} events
 * @param {number[][]} transitionCost
 * @param {number[]} decay
 * @return {number}
 */
var maxScore = function (events, transitionCost, decay) {
  const n = events.length;
  // dp[s][k]: 当前步结束于状态 s、连续串长 k 的最大得分（含当前步惩罚）
  let cur = Array.from({ length: 3 }, () => new Float64Array(n + 1).fill(-Infinity));
  for (let s = 0; s < 3; s++) cur[s][1] = events[0][s]; // 步 0 免惩罚

  for (let i = 1; i < n; i++) {
    const best = new Float64Array(3); // 各状态任意串长的最大值（切换用）
    for (let s = 0; s < 3; s++) {
      let b = -Infinity;
      for (let k = 1; k <= i; k++) if (cur[s][k] > b) b = cur[s][k];
      best[s] = b;
    }
    const nxt = Array.from({ length: 3 }, () => new Float64Array(n + 1).fill(-Infinity));
    for (let s = 0; s < 3; s++) {
      // 保持 s：串长 k -> k+1，惩罚 decay[s]*k
      for (let k = 1; k <= i; k++) {
        if (cur[s][k] === -Infinity) continue;
        const v = cur[s][k] + events[i][s] - decay[s] * k;
        if (v > nxt[s][k + 1]) nxt[s][k + 1] = v;
      }
      // 切换 s -> t：串长重置为 1
      for (let t = 0; t < 3; t++) {
        if (t === s || best[s] === -Infinity) continue;
        const v = best[s] + events[i][t] - transitionCost[s][t];
        if (v > nxt[t][1]) nxt[t][1] = v;
      }
    }
    cur = nxt;
  }

  let ans = -Infinity;
  for (let s = 0; s < 3; s++) {
    for (let k = 1; k <= n; k++) if (cur[s][k] > ans) ans = cur[s][k];
  }
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-4
  strictEqual(maxScore([[9, 2, 1], [8, 3, 1], [2, 7, 1], [9, 2, 1]], [[0, 1, 6], [1, 0, 6], [6, 6, 0]], [4, 1, 1]), 27);
  strictEqual(maxScore([[5, 1, 1], [1, 8, 1], [5, 1, 1]], [[0, 2, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]), 11);
  strictEqual(maxScore([[6, 2, 1], [6, 2, 1], [6, 2, 1]], [[0, 9, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]), 15);
  strictEqual(maxScore([[-1, -4, -4], [-1, -4, -4]], [[0, 5, 5], [5, 0, 5], [5, 5, 0]], [3, 3, 3]), -5);
  // 单步：免惩罚取最大
  strictEqual(maxScore([[1, 5, 2]], [[0, 0, 0], [0, 0, 0], [0, 0, 0]], [1, 1, 1]), 5);
  // decay 全 0：一直保持最优
  strictEqual(maxScore([[3, 1, 1], [3, 1, 1], [3, 1, 1]], [[0, 1, 1], [1, 0, 1], [1, 1, 0]], [0, 0, 0]), 9);

  // 暴力：枚举全部状态序列
  const brute = (events, tc, decay) => {
    const n = events.length;
    const scoreOf = (states) => {
      let sum = events[0][states[0]];
      for (let i = 1; i < n; i++) {
        sum += events[i][states[i]];
        if (states[i] !== states[i - 1]) {
          sum -= tc[states[i - 1]][states[i]];
        } else {
          let k = 1;
          while (i - k - 1 >= 0 && states[i - k - 1] === states[i]) k++;
          sum -= decay[states[i]] * k;
        }
      }
      return sum;
    };
    let best = -Infinity;
    const total = 3 ** n;
    for (let code = 0; code < total; code++) {
      const states = [];
      let c = code;
      for (let i = 0; i < n; i++) {
        states.push(c % 3);
        c = Math.floor(c / 3);
      }
      best = Math.max(best, scoreOf(states));
    }
    return best;
  };
  let seed = 101;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 60; round++) {
    const n = 1 + rand(7);
    const events = Array.from({ length: n }, () =>
      Array.from({ length: 3 }, () => rand(21) - 10));
    const tc = Array.from({ length: 3 }, (_, u) =>
      Array.from({ length: 3 }, (_, v) => (u === v ? 0 : rand(9))));
    const decay = [rand(5), rand(5), rand(5)];
    strictEqual(maxScore(events, tc, decay), brute(events, tc, decay),
      `round ${round}: events=${JSON.stringify(events)} tc=${JSON.stringify(tc)} decay=${decay}`);
  }

  console.log('All local tests passed.');
}
