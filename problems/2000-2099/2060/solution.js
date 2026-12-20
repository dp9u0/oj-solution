/*
 * @lc app=leetcode.cn id=2060 lang=javascript
 *
 * [2060] 同源字符串检测
 */

// @lc code=start
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function(s1, s2) {
  const n = s1.length;
  const m = s2.length;
  // 可达 diff 有界：任一侧可解析出的总长度 <= 999*13 + 9 = 12996
  const memo = new Map();
  const isDigit = (c) => c >= '0' && c <= '9';

  // dfs(i, j, diff): s1[0..i) 已覆盖原串前 a 个字符，s2[0..j) 已覆盖前 b 个字符，diff = a - b。
  // 已覆盖部分必须对应同一原串前缀；数字吸收任意字符，字母字面量必须逐位对应。
  function dfs(i, j, diff) {
    if (i === n && j === m) return diff === 0;
    // 一侧耗尽且落后于对方时，已无字符可消耗来追平
    if (diff > 0 && j >= m) return false;
    if (diff < 0 && i >= n) return false;

    const key = (i * (m + 1) + j) * 27001 + diff + 13000;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;

    let ans = false;
    if (diff > 0) {
      // s1 领先：s2 追赶，s1[i] 已由 s1 的数字吸收覆盖，s2 的字母无需比较
      if (isDigit(s2[j])) {
        let val = 0;
        for (let k = j; k < m && isDigit(s2[k]) && k - j < 3; k++) {
          val = val * 10 + +s2[k];
          if (dfs(i, k + 1, diff - val)) { ans = true; break; }
        }
      } else {
        ans = dfs(i, j + 1, diff - 1);
      }
    } else if (diff < 0) {
      // s2 领先：s1 追赶
      if (isDigit(s1[i])) {
        let val = 0;
        for (let k = i; k < n && isDigit(s1[k]) && k - i < 3; k++) {
          val = val * 10 + +s1[k];
          if (dfs(k + 1, j, diff + val)) { ans = true; break; }
        }
      } else {
        ans = dfs(i + 1, j, diff + 1);
      }
    } else {
      // diff === 0：两侧对齐，下一个原串字符相同
      if (i < n && j < m) {
        if (!isDigit(s1[i]) && !isDigit(s2[j])) {
          // 两侧都是字母字面量，必须相同
          ans = s1[i] === s2[j] && dfs(i + 1, j + 1, 0);
        } else if (isDigit(s1[i])) {
          // 数字串可按任意方式切成 1-3 位的连续块，总消耗为各块值之和
          let val = 0;
          for (let k = i; k < n && isDigit(s1[k]) && k - i < 3; k++) {
            val = val * 10 + +s1[k];
            if (dfs(k + 1, j, val)) { ans = true; break; }
          }
        } else {
          let val = 0;
          for (let k = j; k < m && isDigit(s2[k]) && k - j < 3; k++) {
            val = val * 10 + +s2[k];
            if (dfs(i, k + 1, -val)) { ans = true; break; }
          }
        }
      }
    }
    memo.set(key, ans);
    return ans;
  }

  return dfs(0, 0, 0);
};
// @lc code=end

// TEST:
console.log(possiblyEquals("internationalization", "i18n")); // true
console.log(possiblyEquals("l123e", "44")); // true
console.log(possiblyEquals("a5b", "c5b")); // false
console.log(possiblyEquals("112s", "g841")); // true
console.log(possiblyEquals("ab", "a2")); // false
console.log(possiblyEquals("1a", "b1")); // true（原串 "ba"）
console.log(possiblyEquals("12", "ab")); // false（长度 3/12 vs 2）
console.log(possiblyEquals("9999999999999999999999999999999999999999", "9999999999999999999999999999999999999999")); // true
