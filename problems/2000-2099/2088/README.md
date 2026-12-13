# [2088] 统计农场中肥沃金字塔的数目

## Description


```md
https://leetcode.cn/problems/count-fertile-pyramids-in-a-land/description/
* algorithms
* Hard (66.68%)
* Likes:    47
* Dislikes: -
* Testcase Example:  '[[0,1,1,0],[1,1,1,1]]'
有一个 矩形网格 状的农场，划分为 m 行 n 列的单元格。每个格子要么是 肥沃的 （用 1 表示），要么是 贫瘠 的（用 0 表示）。网格图以外的所有与格子都视为贫瘠的。
农场中的 金字塔 区域定义如下：
区域内格子数目 大于 1 且所有格子都是 肥沃的 。
金字塔 顶端 是这个金字塔 最上方 的格子。金字塔的高度是它所覆盖的行数。令 (r, c) 为金字塔的顶端且高度为 h ，那么金字塔区域内包含的任一格子 (i, j) 需满足 r <= i <= r + h - 1 且 c - (i - r) <= j <= c + (i - r) 。
一个 倒金字塔 类似定义如下：
区域内格子数目 大于 1 且所有格子都是 肥沃的 。
倒金字塔的 顶端 是这个倒金字塔 最下方 的格子。倒金字塔的高度是它所覆盖的行数。令 (r, c) 为金字塔的顶端且高度为 h ，那么金字塔区域内包含的任一格子 (i, j) 需满足 r - h + 1 <= i <= r 且 c - (r - i) <= j <= c + (r - i) 。
下图展示了部分符合定义和不符合定义的金字塔区域。黑色区域表示肥沃的格子。
给你一个下标从 0 开始且大小为 m x n 的二进制矩阵 grid ，它表示农场，请你返回 grid 中金字塔和倒金字塔的 总数目 。

示例 1：

输入：grid = [[0,1,1,0],[1,1,1,1]]
输出：2
解释：
2 个可能的金字塔区域分别如上图蓝色和红色区域所示。
这个网格图中没有倒金字塔区域。
所以金字塔区域总数为 2 + 0 = 2 。
示例 2：

输入：grid = [[1,1,1],[1,1,1]]
输出：2
解释：
金字塔区域如上图蓝色区域所示，倒金字塔如上图红色区域所示。
所以金字塔区域总数目为 1 + 1 = 2 。
示例 3：
输入：grid = [[1,0,1],[0,0,0],[1,0,1]]
输出：0
解释：
网格图中没有任何金字塔或倒金字塔区域。
示例 4：

输入：grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
输出：13
解释：
有 7 个金字塔区域。上图第二和第三张图中展示了它们中的 3 个。
有 6 个倒金字塔区域。上图中最后一张图展示了它们中的 2 个。
所以金字塔区域总数目为 7 + 6 = 13.

提示：
m == grid.length
n == grid[i].length
1 <= m, n <= 1000
1 <= m * n <= 105
grid[i][j] 要么是 0 ，要么是 1 。
Hint 1: Think about how dynamic programming can help solve the problem.
Hint 2: For any fixed cell (r, c), can you calculate the maximum height of the pyramid for which it is the apex? Let us denote this value as dp[r][c].
Hint 3: How will the values at dp[r+1][c-1] and dp[r+1][c+1] help in determining the value at dp[r][c]?
Hint 4: For the cell (r, c), is there a relation between the number of pyramids for which it serves as the apex and dp[r][c]? How does it help in calculating the answer?

```

## Solution

[SourceCode](./solution.js)

## Description (English)

A rectangular farm is divided into an `m x n` grid of cells. Each cell is either fertile (marked `1`) or barren (marked `0`). All cells outside the grid are considered barren.

A **pyramid** region is defined as:

- It contains more than 1 cell, and all cells in the region are fertile.
- The apex of the pyramid is its topmost cell. The height of a pyramid is the number of rows it covers. Given apex `(r, c)` and height `h`, every cell `(i, j)` in the region satisfies `r <= i <= r + h - 1` and `c - (i - r) <= j <= c + (i - r)`.

An **inverted pyramid** is defined similarly:

- It contains more than 1 cell, and all cells in the region are fertile.
- The apex of an inverted pyramid is its bottommost cell. Given apex `(r, c)` and height `h`, every cell `(i, j)` satisfies `r - h + 1 <= i <= r` and `c - (r - i) <= j <= c + (r - i)`.

Given a 0-indexed `m x n` binary matrix `grid` representing the farm, return the total number of pyramid and inverted pyramid regions in `grid`.

Constraints:

- `m == grid.length`, `n == grid[i].length`
- `1 <= m, n <= 1000`, `1 <= m * n <= 10^5`
- `grid[i][j]` is `0` or `1`.

Examples:

- `grid = [[0,1,1,0],[1,1,1,1]]` → `2`
- `grid = [[1,1,1],[1,1,1]]` → `2`
- `grid = [[1,0,1],[0,0,0],[1,0,1]]` → `0`
- `grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]` → `13`

## Approach

Dynamic programming on "maximum pyramid height with apex at each cell".

Define for downward pyramids:

- `dp[r][c]` = maximum height of a downward pyramid whose apex is `(r, c)` (0 if `grid[r][c] == 0`).
- Recurrence (rows processed bottom-up): `dp[r][c] = 1 + min(dp[r+1][c-1], dp[r+1][c], dp[r+1][c+1])` when `grid[r][c] == 1`, treating out-of-grid cells as `dp = 0` (cells outside the grid are barren).
- Base: `dp[m-1][c] = grid[m-1][c]`.

Key fact: if the max height with apex `(r, c)` is `dp[r][c]`, then every height `2..dp[r][c]` is also a valid pyramid with that apex. So the number of pyramids with apex `(r, c)` is `dp[r][c] - 1`. Sum this over all cells.

Symmetrically, compute `idp[r][c]` for inverted pyramids with a top-down pass (`idp[r][c] = 1 + min(idp[r-1][c-1], idp[r-1][c], idp[r-1][c+1])`), and add `idp[r][c] - 1` over all cells.

Answer = sum of both passes. Time `O(m*n)`, space `O(n)` with rolling rows (or `O(m*n)` with full tables, fine for `m*n <= 10^5`).

Sanity check with example 2 (`[[1,1,1],[1,1,1]]`): only apex `(0,1)` reaches height 2 (apexes at the corners are blocked by barren out-of-grid cells), giving 1 pyramid; symmetrically 1 inverted pyramid → total 2. ✓
