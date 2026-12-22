# [4151] 子数组极值比之和 IV

## Description


```md
https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-iv/description/
* algorithms
* Hard (37.33%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '[2,5,3]'
给你一个由 互不相同 的整数组成的数组 nums。
对于一个 子数组，记：
mx 为该子数组的 最大值。
mn 为该子数组的 最小值。
子数组的 极值比 定义为 mx / mn，其中除法结果 向下取整。例如，4 / 3 = 1，13 / 5 = 2。
返回 nums 的所有子数组的 极值比 之和。
子数组 是数组中一段连续且非空的元素序列。

示例 1：
输入： nums = [2,5,3]
输出： 8
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[2]
2
2
2 / 2 = 1


nums[0..1]
[2, 5]
5
2
5 / 2 = 2


nums[0..2]
[2, 5, 3]
5
2
5 / 2 = 2


nums[1..1]
[5]
5
5
5 / 5 = 1


nums[1..2]
[5, 3]
5
3
5 / 3 = 1


nums[2..2]
[3]
3
3
3 / 3 = 1


这 6 个子数组的极值比之和为 1 + 2 + 2 + 1 + 1 + 1 = 8。
示例 2：
输入： nums = [2,10]
输出： 7
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[2]
2
2
2 / 2 = 1


nums[0..1]
[2, 10]
10
2
10 / 2 = 5


nums[1..1]
[10]
10
10
10 / 10 = 1


这 3 个子数组的极值比之和为 1 + 5 + 1 = 7。
示例 3：
输入： nums = [1]
输出： 1
解释：
唯一的子数组是 [1]，其极值比为 1 / 1 = 1。因此，答案为 1。

提示：
1 <= nums.length <= 105
1 <= nums[i] <= 105
nums 中的所有整数 互不相同。
Hint 1: 1a. (Binary search) Fix an element as the minimum of a subarray and use monotonic stacks to determine its valid left and right boundaries.
Hint 2: 1b. (Binary search) For a fixed minimum x, express the floored extremum ratio as the number of positive multiples of x that do not exceed the subarray maximum.
Hint 3: 1c. (Binary search) For each such multiple, count the subarrays containing the fixed minimum whose maximum is at least that multiple.
Hint 4: 1d. (Binary search) Use range maximum queries and binary search to count these subarrays efficiently. Exploit the distinctness of the elements to bound the total number of multiples considered.
Hint 5: 2a. (Disjoint set union) Fix each element as the minimum and determine its valid subarray boundaries using monotonic stacks.
Hint 6: 2b. (Disjoint set union) For each multiple of the fixed minimum, create a query counting subarrays whose maximum is strictly smaller than that multiple.
Hint 7: 2c. (Disjoint set union) Process these queries offline in increasing threshold order, activating elements smaller than the current threshold and merging adjacent active positions.
Hint 8: 2d. (Disjoint set union) Intersect the connected component containing the fixed minimum with its valid boundaries to calculate the number of subarrays satisfying the query.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an array `nums` of **distinct** integers. For a subarray with min `mn` and max `mx`, its extremum ratio is `floor(mx / mn)`. Return the sum over all subarrays.

**Examples:**

```
Input: nums = [2,5,3]  ->  8
Input: nums = [2,10]   ->  7
Input: nums = [1]      ->  1
```

**Constraints:** `1 <= n <= 10^5`, `1 <= nums[i] <= 10^5`（互不相同）

---

## Approach

**枚举最小值 + 阈值离线 + DSU**。单调栈求每个 `i` 的严格小于边界 `prevLess/nextLess`，以 `x = nums[i]` 为最小值的有效子数组数 `total(i) = (i - prevLess[i]) · (nextLess[i] - i)`（每个都含 i）。

利用 `floor(mx/x) = #{t ≥ 1 : mx ≥ t·x}` 交换求和顺序：

`Σ_sub floor(mx/x) = Σ_{t≥1} count_i(t·x)`，`count_i(T)` = mn=x 且 mx ≥ T 的子数组数 = `total(i) − blocked`，其中 blocked 为有效区间内**全部元素 < T** 的 (l, r) 对数。l、r 跨越 ≥T 元素即失效 → blocked 只能落在 i 所在的「< T 连续块」内：`blocked = (i − max(cL, Lmin) + 1) · (min(cR, Rmax) − i + 1)`，`[cL, cR]` 为 i 所在连续块。

离线处理：所有查询 `(t·x, i)`（t ≥ 2）按阈值排序，值升序激活元素并用 DSU（维护连通块左右端）合并相邻激活位。t = 1 的 count = total 直接累加。查询总数 `Σ_i (maxVal/x_i − 1)`，值互异时 ≈ maxVal·H ≈ 1.2×10⁶。

- 时间复杂度：O(n log n + Q log Q · α)，Q ≈ 1.2×10⁶。
- 空间复杂度：O(n + Q)。
