/*
 * @lc app=leetcode.cn id=1202 lang=javascript
 *
 * [1202] 交换字符串中的元素
 */

// @lc code=start
/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
  const n = s.length;
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // 路径压缩（路径减半）
      x = parent[x];
    }
    return x;
  };

  const size = new Int32Array(n).fill(1);
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) {
      parent[ra] = rb;
      size[rb] += size[ra];
    } else {
      parent[rb] = ra;
      size[ra] += size[rb];
    }
  };

  for (const [a, b] of pairs) union(a, b);

  // 按根节点分组
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  }

  const res = s.split('');
  for (const indices of groups.values()) {
    indices.sort((a, b) => a - b);
    const chars = indices.map((i) => s[i]).sort();
    for (let k = 0; k < indices.length; k++) {
      res[indices[k]] = chars[k];
    }
  }
  return res.join('');
};
// @lc code=end

// TEST:
console.log(smallestStringWithSwaps('dcab', [[0, 3], [1, 2]]) === 'bacd');
console.log(smallestStringWithSwaps('dcab', [[0, 3], [1, 2], [0, 2]]) === 'abcd');
console.log(smallestStringWithSwaps('cba', [[0, 1], [1, 2]]) === 'abc');
console.log(smallestStringWithSwaps('abc', []) === 'abc');
console.log(smallestStringWithSwaps('a', [[0, 0]]) === 'a');
console.log(smallestStringWithSwaps('dcab', []) === 'dcab');
console.log(smallestStringWithSwaps('aaabcc', [[0, 6], [1, 5], [2, 4]]) === 'aaabcc');
