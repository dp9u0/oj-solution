# [4136] 使数组变为回文数组的最少操作次数

## Description


```md
https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic/description/
* algorithms
* Medium (51.30%)
* Likes:    3
* Dislikes: -
* Testcase Example:  '[1,2,3,3,1,4]'
给你一个整数数组 nums。
你可以执行下述操作 任意 次（包括零次）：
选择两个整数 x 和 y，将 nums 中所有值为 x 的元素替换为 y。
返回将 nums 变成 回文数组 所需的 最少操作次数。
如果一个数组从左到右和从右到左读取的结果相同，则称它为 回文数组。

示例 1：
输入： nums = [1,2,3,3,1,4]
输出： 2
解释：
以下是一种将 nums 变成回文数组的操作序列：
选择 x = 1 和 y = 4，将 nums 变为 [4, 2, 3, 3, 4, 4]。
选择 x = 2 和 y = 4，将 nums 变为 [4, 4, 3, 3, 4, 4]，这是一个回文数组。
示例 2：
输入： nums = [1,2,3,4,5]
输出： 2
解释：
以下是一种将 nums 变成回文数组的操作序列：
选择 x = 1 和 y = 5，将 nums 变为 [5, 2, 3, 4, 5]。
选择 x = 4 和 y = 2，将 nums 变为 [5, 2, 3, 2, 5]，这是一个回文数组。
示例 3：
输入： nums = [3,4,3]
输出： 0
解释：
nums 已经是一个回文数组。

提示：
1 <= nums.length <= 105
1 <= nums[i] <= 109
Hint 1: Every pair nums[i] and nums[n - 1 - i] must eventually become equal. Also, equal values always remain equal because each operation replaces every occurrence.
Hint 2: Build a graph whose vertices are the distinct values in nums. Connect the two values in each mirrored pair.
Hint 3: All values in a connected component must become equal. A component containing k distinct values requires exactly k - 1 operations.
Hint 4: Count the connected components using DFS, BFS, or DSU. The answer is the number of distinct values minus the number of connected components.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

You may perform the following operation any number of times (including zero): choose two integers `x` and `y`, and replace every occurrence of `x` in `nums` with `y`.

Return the minimum number of operations to make `nums` a palindrome.

**Examples:**

```
Input: nums = [1,2,3,3,1,4]  ->  Output: 2
Input: nums = [1,2,3,4,5]    ->  Output: 2
Input: nums = [3,4,3]        ->  Output: 0
```

**Constraints:** `1 <= nums.length <= 10^5`, `1 <= nums[i] <= 10^9`

---

## Approach

操作替换的是**所有**出现位置 → 相等的值永远保持相等，值之间只能整类合并。每个镜像对 `(nums[i], nums[n-1-i])` 最终必须相等（奇数长度的中位元素无约束，不参与）。

把每个不同的值看作图顶点，每个不等的镜像对连一条边：同一连通分量内的所有值最终必须归并为一个值，大小为 k 的分量恰好需要 `k - 1` 次操作。答案 = 不同值总数 − 连通分量数，用并查集求分量。

- 时间复杂度：O(n · α)。
- 空间复杂度：O(n)。
