/*
 * @lc app=leetcode.cn id=4126 lang=javascript
 *
 * [4126] 统计有效的 K 距离字符串数目
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidStrings = function (n, k) {
  const MOD = 1000000007n;
  const powMod = (base, exp) => {
    let result = 1n;
    let b = BigInt(base) % MOD;
    while (exp > 0) {
      if (exp % 2 === 1) result = (result * b) % MOD;
      b = (b * b) % MOD;
      exp = Math.floor(exp / 2);
    }
    return result;
  };
  return Number((powMod(26, k) * powMod(25, n - k)) % MOD);
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1
  strictEqual(countValidStrings(3, 1), 16250);
  // 示例 2
  strictEqual(countValidStrings(3, 2), 16900);
  // 最小规模 n=2, k=1
  strictEqual(countValidStrings(2, 1), 650);
  // k = n - 1
  strictEqual(countValidStrings(5, 4), 26 ** 4 * 25);
  // 与暴力枚举交叉验证 n=4, k=2（26^2 * 25^2）
  const brute = (n, k) => {
    const MOD = 1000000007;
    let count = 0;
    const total = 26 ** n;
    for (let code = 0; code < total; code++) {
      let c = code;
      const s = [];
      for (let i = 0; i < n; i++) {
        s.push(c % 26);
        c = Math.floor(c / 26);
      }
      let valid = true;
      for (let i = 0; i + k < n; i++) {
        if (s[i] === s[i + k]) { valid = false; break; }
      }
      if (valid) count++;
    }
    return count % MOD;
  };
  strictEqual(countValidStrings(4, 2), brute(4, 2));

  console.log('All local tests passed.');
}
