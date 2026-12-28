/*
 * @lc app=leetcode.cn id=4154 lang=javascript
 *
 * [4154] 两个字符串的排列差 II
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function (s, t) {
  const diff = new Array(26).fill(0);
  let sumAbs = 0;
  let ans = 0;
  for (let k = 0; k < s.length; k++) {
    const a = s.charCodeAt(k) - 97;
    const b = t.charCodeAt(k) - 97;
    if (a !== b) {
      // diff[a] 上升 1：|diff[a]| 的变化（d>=0 时 +1，d<0 时 -1）
      sumAbs += diff[a] < 0 ? -1 : 1;
      diff[a]++;
      // diff[b] 下降 1：|diff[b]| 的变化（d>0 时 -1，d<=0 时 +1）
      sumAbs += diff[b] > 0 ? -1 : 1;
      diff[b]--;
    }
    ans += sumAbs;
  }
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(findPermutationDifference('abc', 'bac'), 2);
  strictEqual(findPermutationDifference('aab', 'aba'), 2);
  strictEqual(findPermutationDifference('abba', 'baab'), 4);
  // 相同字符串，零差
  strictEqual(findPermutationDifference('a', 'a'), 0);
  strictEqual(findPermutationDifference('aa', 'aa'), 0);
  // 单字符交换
  strictEqual(findPermutationDifference('ab', 'ba'), 2);
  // 双字符各两次
  strictEqual(findPermutationDifference('abab', 'baba'), 4);
  // 长前缀错位：s = "aaaabbbb", t = "bbbbaaaa"，逐字符顺序配对
  // a: s 下标 [0,1,2,3], t 下标 [4,5,6,7] → Σ|i-j| = 16
  // b: s 下标 [4,5,6,7], t 下标 [0,1,2,3] → Σ|i-j| = 16
  strictEqual(findPermutationDifference('aaaabbbb', 'bbbbaaaa'), 32);
  // 前缀法与 O(n^2) 顺序配对模拟交叉验证（随机小样例）
  {
    const brute = (s, t) => {
      const pos = {};
      for (let j = 0; j < t.length; j++) {
        (pos[t[j]] ||= []).push(j);
      }
      let total = 0;
      const used = {};
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        used[c] = used[c] || 0;
        total += Math.abs(i - pos[c][used[c]]);
        used[c]++;
      }
      return total;
    };
    const rand = (n) => {
      let x = 12345 + n;
      return () => ((x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    };
    for (let n = 1; n <= 9; n++) {
      const rnd = rand(n * 7 + 3);
      for (let trial = 0; trial < 200; trial++) {
        const half = [];
        for (let i = 0; i < n; i++) half.push(String.fromCharCode(97 + Math.floor(rnd() * 3)));
        const s = half.join('');
        const tArr = half.slice();
        for (let i = tArr.length - 1; i > 0; i--) {
          const j = Math.floor(rnd() * (i + 1));
          [tArr[i], tArr[j]] = [tArr[j], tArr[i]];
        }
        const t = tArr.join('');
        strictEqual(
          findPermutationDifference(s, t),
          brute(s, t),
          `mismatch on s=${s} t=${t}`
        );
      }
    }
  }

  console.log('All local tests passed.');
}
