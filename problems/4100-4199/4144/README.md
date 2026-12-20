# [4144] 子数组极值比之和 I

## Description


```md
https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-i/description/
* algorithms
* Easy (73.04%)
* Dislikes: -
* Testcase Example:  '[1,3,2]\r'
给你一个整数数组 nums。
对于一个 子数组，设：
mx 为子数组的 最大值。
mn 为子数组的 最小值。
子数组的 极值比 定义为 mx / mn，其中除法是 精确 执行的，不进行四舍五入。例如，3 / 2 = 1.5 且 7 / 4 = 1.75。
返回 nums 所有子数组的 极值比 之和。
与真实答案误差在 10-5 以内的答案将被接受。标准的 64 位浮点数类型（如 C++ 和 Java 中的 double，JavaScript 中的 Number，以及 Python 中的 float）具有足够的精度来满足此误差范围。
子数组 是数组中连续且非空的元素序列。

示例 1：
输入： nums = [1,3,2]
输出： 10.50000
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[1]
1
1
1 / 1 = 1


nums[0..1]
[1, 3]
3
1
3 / 1 = 3


nums[0..2]
[1, 3, 2]
3
1
3 / 1 = 3


nums[1..1]
[3]
3
3
3 / 3 = 1


nums[1..2]
[3, 2]
3
2
3 / 2 = 1.5


nums[2..2]
[2]
2
2
2 / 2 = 1


所有 6 个子数组的极值比之和为 1 + 3 + 3 + 1 + 1.5 + 1 = 10.5。
示例 2：
输入： nums = [3,7]
输出： 4.33333
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[3]
3
3
3 / 3 = 1


nums[0..1]
[3, 7]
7
3
7 / 3 ≈ 2.33333


nums[1..1]
[7]
7
7
7 / 7 = 1


所有 3 个子数组的极值比之和为 1 + 7 / 3 + 1 ≈ 4.33333。
示例 3：
输入： nums = [6,6,6,6,6]
输出： 15.00000
解释：

所有 15 个子数组的最大值均为 6，最小值也均为 6。因此，每个子数组的极值比为 6 / 6 = 1。


因此，所有子数组的极值比之和为 15。


提示：
1 <= nums.length <= 100
1 <= nums[i] <= 100

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

For a subarray, let `mx` be its maximum and `mn` its minimum. Its **extremum ratio** is `mx / mn` (exact division, no rounding).

Return the sum of extremum ratios over all subarrays of `nums`. Answers within 1e-5 of the true value are accepted.

**Examples:**

```
Input: nums = [1,3,2]      ->  10.5
Input: nums = [3,7]        ->  4.33333...
Input: nums = [6,6,6,6,6]  ->  15
```

**Constraints:** `1 <= nums.length <= 100`, `1 <= nums[i] <= 100`

---

## Approach

数据规模小（n ≤ 100），直接枚举左端点 `l`，向右扫 `r` 递增维护区间最大/最小值，累加 `mx / mn`。

- 时间复杂度：O(n²)。
- 空间复杂度：O(1)。
