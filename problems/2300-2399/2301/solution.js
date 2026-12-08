/*
 * @lc app=leetcode.cn id=2301 lang=javascript
 *
 * [2301] 替换字符后匹配
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
  const n = s.length;
  const m = sub.length;
  if (m > n) return false;
  const W = (m + 31) >> 5;

  // matchable(old) = {old} ∪ {new : (old, new) ∈ mappings}，统一用 charCode 作键
  const matchable = new Map();
  for (const [oldc, newc] of mappings) {
    const oc = oldc.charCodeAt(0);
    const nc = newc.charCodeAt(0);
    let set = matchable.get(oc);
    if (!set) {
      set = new Set([oc]);
      matchable.set(oc, set);
    }
    set.add(nc);
  }

  // 按模式字符分组，批量构建字符类矩阵 M[c]：字符 c 能匹配哪些模式位置
  const positionsByChar = new Map();
  for (let p = 0; p < m; p++) {
    const pc = sub.charCodeAt(p);
    let arr = positionsByChar.get(pc);
    if (!arr) {
      arr = [];
      positionsByChar.set(pc, arr);
    }
    arr.push(p);
  }

  const M = new Map();
  for (const [pc, positions] of positionsByChar) {
    const set = matchable.get(pc) || new Set([pc]);
    for (const c of set) {
      let row = M.get(c);
      if (!row) {
        row = new Int32Array(W);
        M.set(c, row);
      }
      for (const p of positions) {
        row[p >> 5] |= 1 << (p & 31);
      }
    }
  }

  // Shift-And 位并行：D bit p = sub[0..p] 匹配到 s 中结束于当前字符的前缀
  // 每步即时检查 bit m-1：完整匹配一旦出现即可返回，避免被后续字符清零
  const checkWord = (m - 1) >> 5;
  const checkBit = 1 << ((m - 1) & 31);
  const D = new Int32Array(W);
  for (let j = 0; j < n; j++) {
    const row = M.get(s.charCodeAt(j));
    if (!row) {
      D.fill(0);
      continue;
    }
    for (let w = W - 1; w >= 0; w--) {
      const shifted = w === 0 ? (D[0] << 1) | 1 : (D[w] << 1) | (D[w - 1] >>> 31);
      D[w] = shifted & row[w];
    }
    if (D[checkWord] & checkBit) return true;
  }
  return false;
};
// @lc code=end

// TEST:
console.log(matchReplacement("fool3e7bar", "leet", [["e", "3"], ["t", "7"], ["t", "8"]]) === true);
console.log(matchReplacement("fooleetbar", "f00l", [["o", "0"]]) === false);
console.log(matchReplacement("Fool33tbaR", "leetd", [["e", "3"], ["t", "7"], ["t", "8"], ["d", "b"], ["p", "b"]]) === true);
console.log(matchReplacement("a", "a", []) === true);
console.log(matchReplacement("a", "b", []) === false);
console.log(matchReplacement("abc", "abc", []) === true);
console.log(matchReplacement("aaaa", "aaab", []) === false);
console.log(matchReplacement("abab", "baba", []) === false);
console.log(matchReplacement("shutm", "shizhu", [["z", "m"], ["u", "u"], ["i", "i"], ["h", "h"]]) === false);
console.log(matchReplacement("1234567890abcdef", "7890", []) === true);
console.log(matchReplacement("ABCDEFG", "abc", []) === false);
console.log(matchReplacement("AAAA", "AA", [["A", "A"]]) === true);
console.log(matchReplacement("zzzzz", "zzz", [["z", "y"]]) === true);
console.log(matchReplacement("sub,strlen", "strlen", [["s", "s"], ["t", "t"]]) === true);
