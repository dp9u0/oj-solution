/*
 * @lc app=leetcode.cn id=2088 lang=javascript
 *
 * [2088] 统计农场中肥沃金字塔的数目
 */

// @lc code=start
/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
  const m = grid.length;
  const n = grid[0].length;

  // count(heights, rowOrder) computes, for each cell, the max height of a
  // "pointed-at" pyramid (apex at that cell) and accumulates heights - 1.
  // topToBottom=true  => downward-apex (inverted) pyramids, from row 0 to m-1
  // topToBottom=false => upward-apex (upright) pyramids, from row m-1 to 0
  const count = (topToBottom) => {
    let prev = new Array(n).fill(0);
    let total = 0;
    const start = topToBottom ? 0 : m - 1;
    const end = topToBottom ? m : -1;
    const step = topToBottom ? 1 : -1;
    for (let r = start; r !== end; r += step) {
      const cur = new Array(n).fill(0);
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === 0) continue;
        // out-of-grid neighbor counts as 0 (barren outside the grid)
        let minPrev = c - 1 >= 0 && c + 1 < n ? Math.min(prev[c - 1], prev[c], prev[c + 1]) : 0;
        cur[c] = minPrev + 1;
        if (cur[c] >= 2) total += cur[c] - 1;
      }
      prev = cur;
    }
    return total;
  };

  return count(false) + count(true);
};
// @lc code=end

// TEST:
const assert = require('assert');

// official examples
assert.strictEqual(countPyramids([[0, 1, 1, 0], [1, 1, 1, 1]]), 2);
assert.strictEqual(countPyramids([[1, 1, 1], [1, 1, 1]]), 2);
assert.strictEqual(countPyramids([[1, 0, 1], [0, 0, 0], [1, 0, 1]]), 0);
assert.strictEqual(countPyramids([[1, 1, 1, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 0, 0, 1]]), 13);
// edge: single cell / single row -> needs more than 1 cell
assert.strictEqual(countPyramids([[1]]), 0);
assert.strictEqual(countPyramids([[1, 1]]), 0);
// 3x3 all fertile: apex(0,1)&apex(1,1) upright + mirrored inverted
assert.strictEqual(countPyramids([[1, 1, 1], [1, 1, 1], [1, 1, 1]]), 4);
// 4 rows x 5 cols all ones: upright apexes sum to 11, inverted mirror 11
assert.strictEqual(countPyramids([[1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]]), 22);

console.log('All tests passed!');
