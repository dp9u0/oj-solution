/*
 * @lc app=leetcode.cn id=3983 lang=javascript
 *
 * [3983] 一次替换后的子序列
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
  const n = s.length;
  const m = t.length;
  if (n > m) return false;

  // pre[i]: earliest ending index in t after greedily matching s[0..i-1]; m means impossible
  const IMPOSSIBLE = m;
  const pre = new Array(n + 1).fill(IMPOSSIBLE);
  pre[0] = -1;
  let j = 0;
  for (let i = 1; i <= n && j < m; i++) {
    while (j < m && t[j] !== s[i - 1]) j++;
    if (j < m) {
      pre[i] = j;
      j++;
    }
  }

  // suf[i]: latest starting index in t for greedily matching s[i..n-1]; -1 means impossible
  const suf = new Array(n + 1).fill(-1);
  suf[n] = m;
  let k = m - 1;
  for (let i = n - 1; i >= 0 && k >= 0; i--) {
    while (k >= 0 && t[k] !== s[i]) k--;
    if (k >= 0) {
      suf[i] = k;
      k--;
    }
  }

  // s is already a subsequence of t
  if (pre[n] !== IMPOSSIBLE) return true;

  // try replacing s[i]: prefix s[0..i-1] and suffix s[i+1..n-1] must leave one free slot between
  for (let i = 0; i < n; i++) {
    if (pre[i] !== IMPOSSIBLE && suf[i + 1] !== -1 && suf[i + 1] - pre[i] >= 2) {
      return true;
    }
  }
  return false;
};
// @lc code=end

// TEST:
console.log(canMakeSubsequence('cat', 'chat')); // true
console.log(canMakeSubsequence('plane', 'apple')); // false
console.log(canMakeSubsequence('a', 'b')); // true
console.log(canMakeSubsequence('abc', 'xyz')); // false
console.log(canMakeSubsequence('ax', 'xay')); // false
console.log(canMakeSubsequence('axb', 'xayzb')); // true
console.log(canMakeSubsequence('ab', 'cb')); // true
console.log(canMakeSubsequence('longerthan', 'short')); // false
console.log(canMakeSubsequence('abc', 'abc')); // true
console.log(canMakeSubsequence('abcd', 'abc')); // false
