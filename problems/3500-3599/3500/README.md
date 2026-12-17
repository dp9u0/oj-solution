# [3500] 将数组分割为子数组的最小代价

## Description


```md
https://leetcode.cn/problems/minimum-cost-to-divide-array-into-subarrays/description/
* algorithms
* Hard (45.69%)
* Likes:    12
* Dislikes: -
* Testcase Example:  '[3,1,4]\n[4,6,6]\n1'
给你两个长度相等的整数数组 nums 和 cost，和一个整数 k。
你可以将 nums 分割成多个子数组。第 i 个子数组由元素 nums[l..r] 组成，其代价为：
(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])。
注意，i 表示子数组的顺序：第一个子数组为 1，第二个为 2，依此类推。
返回通过任何有效划分得到的 最小 总代价。
子数组 是一个连续的 非空 元素序列。

示例 1：
输入： nums = [3,1,4], cost = [4,6,6], k = 1
输出： 110
解释：
将 nums 分割为子数组 [3, 1] 和 [4] ，得到最小总代价。
第一个子数组 [3,1] 的代价是 (3 + 1 + 1 * 1) * (4 + 6) = 50。
第二个子数组 [4] 的代价是 (3 + 1 + 4 + 1 * 2) * 6 = 60。
示例 2：
输入： nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7
输出： 985
解释：
将 nums 分割为子数组 [4, 8, 5, 1] ，[14, 2, 2] 和 [12, 1] ，得到最小总代价。
第一个子数组 [4, 8, 5, 1] 的代价是 (4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525。
第二个子数组 [14, 2, 2] 的代价是 (4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250。
第三个子数组 [12, 1] 的代价是 (4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210。

提示：
1 <= nums.length <= 1000
cost.length == nums.length
1 <= nums[i], cost[i] <= 1000
1 <= k <= 1000
Hint 1: dp[i] is the minimum cost to split the array suffix starting at i.
Hint 2: Observe that no matter how many subarrays we have, if we have the first subarray on the left, the total cost of the previous subarrays increases by k * total_cost_of_the_subarray. This is because when we increase i to (i + 1), the cost increase is just the suffix sum of the cost array.

```

## Description (English)

You are given two integer arrays `nums` and `cost` of the same length, and an integer `k`.

You may split `nums` into several subarrays. The i-th subarray consists of elements `nums[l..r]`, and its cost is:

```
(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])
```

Note that `i` denotes the order of the subarray: the first subarray is 1, the second is 2, and so on.

Return the minimum total cost over all valid splittings.

A subarray is a contiguous non-empty sequence of elements.

Example 1: nums = [3,1,4], cost = [4,6,6], k = 1 → 110 (split as [3,1] and [4]).
Example 2: nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7 → 985.

Constraints: 1 <= nums.length <= 1000; cost.length == nums.length; 1 <= nums[i], cost[i] <= 1000; 1 <= k <= 1000.

## 思路

**后缀 DP 消除"子数组序号"的影响（O(n²)）：**

子数组代价里的 `k * i`（i 是子数组在整个划分中的序号）使得直接对前缀做 DP 必须额外记录"已切成几段"，状态变成 `dp[i][t]`，转移 O(n) 会到 O(n³)。

换一个方向：定义 `dp[i]` = 把后缀 `nums[i..n-1]` 划分好、且**第一段序号记为 1** 时的最小总代价，`dp[n] = 0`。

枚举第一段为 `nums[i..j-1]`：
- 该段代价 = `(prefixNums[j] + k) * (costPrefix[j] - costPrefix[i])`，其中 `prefixNums[j]` 是 nums 前 j 个元素之和，`costPrefix` 是 cost 的前缀和。
- 剩余部分 `nums[j..n-1]` 按 `dp[j]` 的定义每段序号从 1..m 变成了 2..m+1，每段代价都多乘一次 `k * 该段 cost 和`，总增量恰为 `k * (costPrefix[n] - costPrefix[j])`。

于是：

```
dp[i] = min over j in (i, n] of
  dp[j] + (prefixNums[j] + k) * (costPrefix[j] - costPrefix[i]) + k * (costPrefix[n] - costPrefix[j])
```

答案为 `dp[0]`。总复杂度 O(n²)，n ≤ 1000 足够。数值上界约 10¹⁵，JS number 安全。

验证（示例 1，nums=[3,1,4], cost=[4,6,6], k=1）：dp[2]=54，dp[1]=min(90,108)=90，dp[0]=min(118,110,144)=110 ✓。

## Solution

[SourceCode](./solution.js)
