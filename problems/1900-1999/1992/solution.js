/*
 * @lc app=leetcode.cn id=1992 lang=javascript
 *
 * [1992] 找到所有的农场组
 */

// @lc code=start
/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
  const m = land.length;
  const n = land[0].length;
  const result = [];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (land[r][c] !== 1) continue;
      // 左上角：上方与左方都不是农场（或越界）
      if (r > 0 && land[r - 1][c] === 1) continue;
      if (c > 0 && land[r][c - 1] === 1) continue;

      // 沿行向右、沿列向下扩张出矩形边界
      let r2 = r;
      let c2 = c;
      while (c2 + 1 < n && land[r][c2 + 1] === 1) c2++;
      while (r2 + 1 < m && land[r2 + 1][c] === 1) r2++;
      result.push([r, c, r2, c2]);
    }
  }

  return result;
};
// @lc code=end

// TEST:
console.log(JSON.stringify(findFarmland([[1, 0, 0], [0, 1, 1], [0, 1, 1]])) === JSON.stringify([[0, 0, 0, 0], [1, 1, 2, 2]]));
console.log(JSON.stringify(findFarmland([[1, 1], [1, 1]])) === JSON.stringify([[0, 0, 1, 1]]));
console.log(JSON.stringify(findFarmland([[0]])) === JSON.stringify([]));
console.log(JSON.stringify(findFarmland([[1]])) === JSON.stringify([[0, 0, 0, 0]]));
console.log(JSON.stringify(findFarmland([[0, 0], [0, 0]])) === JSON.stringify([]));
console.log(JSON.stringify(findFarmland([[1, 1, 1], [1, 1, 1], [0, 0, 0], [1, 1, 0]])) === JSON.stringify([[0, 0, 1, 2], [3, 0, 3, 1]]));
console.log(JSON.stringify(findFarmland([[0, 1, 0], [0, 1, 0], [0, 1, 0]])) === JSON.stringify([[0, 1, 2, 1]]));
