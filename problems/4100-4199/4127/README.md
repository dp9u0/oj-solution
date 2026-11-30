# [4127] 最大广告牌收益

## Description


```md
https://leetcode.cn/problems/maximum-billboard-revenue/description/
* algorithms
* Medium (38.29%)
* Dislikes: -
* Testcase Example:  '[1,5,9]\n[2,3,4]\n4\n2'
给你一个 严格递增 的整数数组 positions，其中 positions[i] 是城市 i 在一条直线上的位置，以及一个整数数组 revenue，其中 revenue[i] 是在城市 i 建造普通广告牌所能获得的收益。
同时给你两个整数 gap 和 boost。
你可以在每个城市 最多 建造一个广告牌。任意两个广告牌之间的距离必须 至少 为 gap，其中城市 i 和城市 j 之间的距离为 abs(positions[i] - positions[j])。
你 最多 可以将其中一个建造的广告牌设为 数字广告牌 。在城市 i 的数字广告牌可以获得 boost * revenue[i] 的收益，而不是 revenue[i]，但它与任何其他广告牌之间的距离必须 至少 为 2 * gap。
返回所能获得的 最大 总收益。
如果一个数组的每个元素都 严格大于 它 前一个 元素（如果存在），则称该数组是 严格递增 的。

示例 1:
输入: positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2
输出: 10
解释:
在 positions[2] = 9 建造一个数字广告牌，获得收益 boost * revenue[2] = 2 * 4 = 8。
其他所有广告牌必须距离它至少 2 * gap = 8：

positions[2] - positions[1] = 9 - 5 = 4，小于 8，因此不在该城市建广告牌。
positions[2] - positions[0] = 9 - 1 = 8，可以建造广告牌。


在 positions[0] = 1 建造一个普通广告牌，获得收益 revenue[0] = 2。
总收益为 8 + 2 = 10。
示例 2:
输入: positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2
输出: 12
解释:
在 positions[1] = 3 建造一个数字广告牌，获得收益 boost * revenue[1] = 2 * 6 = 12。
其他所有广告牌必须距离它至少 2 * gap = 4：

positions[1] - positions[0] = 3 - 1 = 2，小于 4，因此不在该城市建广告牌。
positions[2] - positions[1] = 5 - 3 = 2，小于 4，因此不在该城市建广告牌。


总收益为 12，来自这单个广告牌。
示例 3:
输入: positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2
输出: 7
解释:
在所有三个城市都建造普通广告牌，这是允许的，因为不需要数字广告牌：

positions[1] - positions[0] = 3 - 1 = 2，至少为 gap = 2。
positions[2] - positions[1] = 5 - 3 = 2，至少为 gap = 2。


总收益为 2 + 3 + 2 = 7。

提示:
1 <= positions.length == revenue.length <= 105
1 <= positions[i], revenue[i] <= 105
1 <= gap, boost <= 105
positions 按严格递增顺序排序
Hint 1: First consider using only normal billboards. Use dynamic programming on prefixes, choosing whether to skip each city or build there and combine it with the best compatible prefix.
Hint 2: Compute the corresponding best revenues for suffixes as well. Binary search can locate the nearest compatible boundaries.
Hint 3: Fix city i as the digital billboard. Other billboards must lie at positions at most positions[i] - 2 * gap or at least positions[i] + 2 * gap. The best choices on these two sides are independent.
Hint 4: Combine boost * revenue[i] with the best allowed prefix and suffix. Try every digital city and also include the best solution with no digital billboard.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given a **strictly increasing** integer array `positions`, where `positions[i]` is the position of city `i` on a line, and an integer array `revenue`, where `revenue[i]` is the revenue gained by building a normal billboard in city `i`.

You are also given two integers `gap` and `boost`.

You may build **at most one** billboard in each city. The distance between any two billboards must be **at least** `gap`, where the distance between cities `i` and `j` is `abs(positions[i] - positions[j])`.

You may designate **at most one** built billboard as a **digital** billboard. A digital billboard in city `i` earns `boost * revenue[i]` instead of `revenue[i]`, but it must be at least `2 * gap` away from every other billboard.

Return the maximum total revenue achievable.

**Example 1:**

```
Input: positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2
Output: 10
Explanation:
Build a digital billboard at positions[2] = 9, earning boost * revenue[2] = 8.
All other billboards must be at least 2 * gap = 8 away: city 1 (distance 4) is excluded, city 0 (distance 8) is allowed.
Build a normal billboard at positions[0] = 1, earning revenue[0] = 2.
Total: 8 + 2 = 10.
```

**Example 2:**

```
Input: positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2
Output: 12
Explanation:
Build only a digital billboard at positions[1] = 3, earning 12; both neighbors are within 2 * gap = 4.
```

**Example 3:**

```
Input: positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2
Output: 7
Explanation:
Build normal billboards in all three cities: 2 + 3 + 2 = 7.
```

**Constraints:**

- `1 <= positions.length == revenue.length <= 10^5`
- `1 <= positions[i], revenue[i] <= 10^5`
- `1 <= gap, boost <= 10^5`
- `positions` is sorted in strictly increasing order.

---

## Approach

**普通广告牌的前缀/后缀 DP**：`preDp[i]` 为只用城市 `0..i`、两两间距 `≥ gap` 的最大收益。转移 `preDp[i] = max(preDp[i-1], revenue[i] + preDp[j])`，其中 `j` 是满足 `positions[j] <= positions[i] - gap` 的最大下标（经典加权区间调度）。`positions` 递增使 `j` 随 `i` 单调右移，双指针 O(n)。同理自右向左求 `sufDp[i]`（只用城市 `i..n-1`）。

**枚举数字广告牌**：固定城市 `i` 为数字广告牌，其余普通广告牌只能位于 `positions[i] ± 2*gap` 之外，两侧互不干扰（左右两侧城市间距 `≥ 4*gap > gap`），收益独立取 `preDp[left] + sufDp[right]`，候选值 `boost * revenue[i] + 左最优 + 右最优`。边界下标同样随 `i` 单调，双指针。

答案为「全部普通」的 `preDp[n-1]` 与所有数字候选的最大值。

- 时间复杂度：O(n)。
- 空间复杂度：O(n)。
