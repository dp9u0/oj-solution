/*
 * @lc app=leetcode.cn id=1791 lang=javascript
 *
 * [1791] 找出星型图的中心节点
 */

// @lc code=start
/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function (edges) {
  const [a, b] = edges[0];
  const [c, d] = edges[1];
  return a === c || a === d ? a : b;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  strictEqual(findCenter([[1, 2], [2, 3], [4, 2]]), 2);
  strictEqual(findCenter([[1, 2], [5, 1], [1, 3], [1, 4]]), 1);
  // 中心在前两条边的一、二位置各出现一次
  strictEqual(findCenter([[3, 1], [2, 3], [3, 4]]), 3);
  strictEqual(findCenter([[3, 1], [3, 2], [4, 3]]), 3);
  // 最小 n=3
  strictEqual(findCenter([[1, 3], [2, 3]]), 3);

  console.log('All local tests passed.');
}
