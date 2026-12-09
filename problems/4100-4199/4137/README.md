# [4137] 通过反转前缀对数组排序 II

## Description


```md
https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii/description/
* algorithms
* Hard (70.95%)
* Likes:    3
* Dislikes: -
* Testcase Example:  '[3,2,0,1]\n[2,3,4]\n[2,3,7]'
给你一个长度为 n 的整数数组 nums，其中 nums 是区间 [0, n - 1] 内所有整数的一个 排列。
另给你两个长度相同的整数数组 pre 和 cost。
每次操作，选择一个下标 i，反转 nums 的前 pre[i] 个元素，代价为 cost[i]。你可以执行任意次操作。
例如，反转 [3, 0, 2, 1] 的前 3 个元素，得到 [2, 0, 3, 1]。
返回将数组按 升序 排列所需的 最小总代价。如果 无法 对数组完成排序，则返回 -1。
数组的 前缀 由其前 x 个元素组成，其中 1 <= x <= n。
排列 是将一个数组的所有元素重新排列后得到的序列。

示例 1：
输入： nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]
输出： 9
解释：
反转前 pre[2] = 4 个元素，代价为 cost[2] = 7，得到 nums = [1, 0, 2, 3]。
反转前 pre[0] = 2 个元素，代价为 cost[0] = 2，得到 nums = [0, 1, 2, 3]。
总代价为 7 + 2 = 9。
示例 2：
输入： nums = [2,1,0], pre = [2,1], cost = [5,8]
输出： -1
解释：
使用给定的前缀长度无法完成排序，因此答案为 -1。
示例 3：
输入： nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]
输出： 12
解释：
反转前 pre[1] = 3 个元素，代价为 cost[1] = 1，得到 nums = [3, 1, 0, 2]。
反转前 pre[2] = 4 个元素，代价为 cost[2] = 9，得到 nums = [2, 0, 1, 3]。
反转前 pre[1] = 3 个元素，代价为 cost[1] = 1，得到 nums = [1, 0, 2, 3]。
反转前 pre[0] = 2 个元素，代价为 cost[0] = 1，得到 nums = [0, 1, 2, 3]。
总代价为 1 + 9 + 1 + 1 = 12。

提示：
1 <= n == nums.length <= 8
0 <= nums[i] <= n - 1
1 <= pre.length == cost.length <= n
1 <= pre[i] <= n
1 <= cost[i] <= 105
nums 是从 0 到 n - 1 的所有整数的一个排列。
pre 中的整数 互不相同。
Hint 1: Since n is at most 8, there are at most 8! = 40320 different permutations.
Hint 2: Treat each permutation as a graph vertex. Reversing its first pre[i] elements gives a neighboring vertex connected by an edge of weight cost[i].
Hint 3: The edge weights are positive but may differ. Use Dijkstra's algorithm to find the minimum cost from nums to the sorted permutation.
Hint 4: Encode each permutation as a string or integer and store its smallest known cost. If the sorted permutation is unreachable, return -1.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums` of length `n`, which is a permutation of `[0, n - 1]`, plus two arrays `pre` and `cost` of equal length.

Each operation picks an index `i` and reverses the first `pre[i]` elements of `nums`, at cost `cost[i]`. You may perform any number of operations.

Return the minimum total cost to sort `nums` in ascending order, or `-1` if impossible.

**Examples:**

```
Input: nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]  ->  Output: 9
Input: nums = [2,1,0], pre = [2,1], cost = [5,8]        ->  Output: -1
Input: nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]  ->  Output: 12
```

**Constraints:** `1 <= n <= 8`（`nums` 是 `[0, n-1]` 的排列）、`1 <= pre[i] <= n`、`1 <= cost[i] <= 10^5`、`pre` 中整数互不相同

---

## Approach

n ≤ 8 → 至多 8! = 40320 种排列，把每种排列作为图节点：一次操作（反转前 `pre[i]` 个元素）即一条权 `cost[i]` 的有向边。以 `nums` 为源点跑 Dijkstra，目标为升序排列；不可达返回 -1。

排列用 Lehmer 码（阶乘进制）双向编解码，`dist` 用长度 8! 的数组按秩索引；二叉堆实现优先队列。最短路代价上界 40319 × 10^5 ≈ 4×10^9 超过 Int32，用 Float64 存储。

- 时间复杂度：O(8! · m · log(8!) · n²)，m = pre.length ≤ 8。
- 空间复杂度：O(8!)。
