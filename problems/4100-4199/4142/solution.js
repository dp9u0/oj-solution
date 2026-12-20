/*
 * @lc app=leetcode.cn id=4142 lang=javascript
 *
 * [4142] 最小平衡分割点
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function (s, queries) {
  // 首次/末次出现位置
  const first = new Array(26).fill(-1);
  const last = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const v = s.charCodeAt(i) - 97;
    if (first[v] === -1) first[v] = i;
    last[v] = i;
  }

  const cache = new Map();
  const solve = (query) => {
    if (cache.has(query)) return cache.get(query);
    const c = query.charCodeAt(0) - 97;
    const d = query.charCodeAt(1) - 97;
    const events = [];
    let k = 0;
    for (let v = c; v <= d; v++) {
      if (first[v] !== -1) {
        events.push(first[v], last[v]);
        k++;
      }
    }
    let ans;
    if (k === 0) {
      ans = 0; // 值域内无字母：任意分割都平衡
    } else {
      events.sort((a, b) => a - b);
      // diff 每事件 +1；第 k 个事件处恰好为 0 当且仅当第 k、k+1 个事件不同位
      ans = events[k - 1] < events[k] ? events[k - 1] : -1;
    }
    cache.set(query, ans);
    return ans;
  };

  return queries.map(solve);
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { deepStrictEqual } = require('assert');

  // 示例 1-3
  deepStrictEqual(balancedSplits('abcba', ['ac', 'aa', 'bb', 'yz']), [-1, 0, 1, 0]);
  deepStrictEqual(balancedSplits('aabbc', ['ac', 'ab', 'cc', 'dz']), [2, 1, -1, 0]);
  deepStrictEqual(balancedSplits('ab', ['ab', 'aa', 'yz']), [0, -1, 0]);
  // 重复字母与同位事件（f == l）：分割 0 即平衡
  deepStrictEqual(balancedSplits('aaaa', ['aa']), [0]);
  // 同位事件（f == l）：diff 跳过 0，无解
  deepStrictEqual(balancedSplits('abc', ['cc']), [-1]);
  // n=2 边界
  deepStrictEqual(balancedSplits('ba', ['ab']), [0]);

  // 暴力：逐分割点统计左右值域内不同字母数
  const brute = (s, queries) => {
    const inRange = (ch, q) => ch >= q[0] && ch <= q[1];
    return queries.map((q) => {
      const n = s.length;
      for (let i = 0; i < n - 1; i++) {
        const left = new Set();
        const right = new Set();
        for (let t = 0; t <= i; t++) if (inRange(s[t], q)) left.add(s[t]);
        for (let t = i + 1; t < n; t++) if (inRange(s[t], q)) right.add(s[t]);
        if (left.size === right.size) return i;
      }
      return -1;
    });
  };
  let seed = 71;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 150; round++) {
    const len = 2 + rand(30);
    let s = '';
    for (let i = 0; i < len; i++) s += String.fromCharCode(97 + rand(6));
    const queries = [];
    for (let j = 0; j < 8; j++) {
      const a = String.fromCharCode(97 + rand(6));
      const b = String.fromCharCode(97 + rand(6));
      queries.push(a <= b ? a + b : b + a);
    }
    deepStrictEqual(balancedSplits(s, queries), brute(s, queries), `round ${round}: s=${s} q=${queries}`);
  }

  console.log('All local tests passed.');
}
