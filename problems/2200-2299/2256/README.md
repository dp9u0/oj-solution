# [2256] 最小平均差

## Description


```md
https://leetcode.cn/problems/minimum-average-difference/description/
* algorithms
* Medium (39.24%)
* Likes:    35
* Dislikes: -
* Testcase Example:  '[2,5,3,9,5,3]'
给你一个下标从 0 开始长度为 n 的整数数组 nums 。
下标 i 处的 平均差 指的是 nums 中 前 i + 1 个元素平均值和 后 n - i - 1 个元素平均值的 绝对差 。两个平均值都需要 向下取整 到最近的整数。
请你返回产生 最小平均差 的下标。如果有多个下标最小平均差相等，请你返回 最小 的一个下标。
注意：
两个数的 绝对差 是两者差的绝对值。
n 个元素的平均值是 n 个元素之 和 除以（整数除法） n 。
0 个元素的平均值视为 0 。

示例 1：
输入：nums = [2,5,3,9,5,3]
输出：3
解释：
- 下标 0 处的平均差为：
2 / 1 - (5 + 3 + 9 + 5 + 3) / 5
=
2 / 1 - 25 / 5
=
2 - 5
= 3 。
- 下标 1 处的平均差为：
(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4
=
7 / 2 - 20 / 4
=
3 - 5
= 2 。
- 下标 2 处的平均差为：
(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3
=
10 / 3 - 17 / 3
=
3 - 5
= 2 。
- 下标 3 处的平均差为：
(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2
=
19 / 4 - 8 / 2
=
4 - 4
= 0 。
- 下标 4 处的平均差为：
(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1
=
24 / 5 - 3 / 1
=
4 - 3
= 1 。
- 下标 5 处的平均差为：
(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0
=
27 / 6 - 0
=
4 - 0
= 4 。
下标 3 处的平均差为最小平均差，所以返回 3 。
示例 2：
输入：nums = [0]
输出：0
解释：
唯一的下标是 0 ，所以我们返回 0 。
下标 0 处的平均差为：
0 / 1 - 0
=
0 - 0
= 0 。

提示：
1 <= nums.length <= 105
0 <= nums[i] <= 105
Hint 1: How can we use precalculation to efficiently calculate the average difference at an index?
Hint 2: Create a prefix and/or suffix sum array.

```

## Description (English)

You are given a 0-indexed integer array `nums` of length `n`.

The **average difference** of the array at index `i` is the **absolute difference** between the average of the **first `i + 1`** elements of `nums` and the average of the **last `n - i - 1`** elements. Both averages should be **rounded down** to the nearest integer.

Return the index with the **minimum average difference**. If there are multiple such indices, return the **smallest** one.

**Note:**

- The **absolute difference** of two numbers is the absolute value of their difference.
- The **average** of `n` elements is the **sum** of the `n` elements divided (**integer division**) by `n`.
- The average of `0` elements is considered to be `0`.

**Example 1:**

```
Input: nums = [2,5,3,9,5,3]
Output: 3
Explanation:
- The average difference at index 0 is: |2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 - 5| = 3.
- The average difference at index 1 is: |(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |3 - 5| = 2.
- The average difference at index 2 is: |(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |3 - 5| = 2.
- The average difference at index 3 is: |(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |4 - 4| = 0.
- The average difference at index 4 is: |(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |4 - 3| = 1.
- The average difference at index 5 is: |(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |4 - 0| = 4.
The average difference at index 3 is the minimum, so return 3.
```

**Example 2:**

```
Input: nums = [0]
Output: 0
Explanation:
The only index is 0, so return 0. Its average difference is |0 / 1 - 0| = 0.
```

**Constraints:**

- `1 <= nums.length <= 10^5`
- `0 <= nums[i] <= 10^5`

## 思路

**前缀和 + 一次遍历（O(n) 时间，O(1) 空间）**

1. 先求出数组总和 `total`。
2. 维护运行中的前缀和 `prefixSum`，遍历每个下标 `i`（0-based）：
   - 前缀部分：`i + 1` 个元素，平均值 = `Math.floor(prefixSum / (i + 1))`。
   - 后缀部分：`n - i - 1` 个元素，和为 `total - prefixSum`；若个数为 0 则平均值为 0，否则 `Math.floor((total - prefixSum) / (n - i - 1))`。
   - 平均差 = 两个平均值之差的绝对值。
3. 记录最小平均差及其下标；由于从左到右遍历且只在严格更小时更新，相等时自然保留最小下标。

正确性说明：`nums[i] >= 0`，前缀和单调不减，每个下标的平均差仅依赖前缀和与总和，一次遍历即可求出所有值。总和最大为 `10^5 * 10^5 = 10^10`，JavaScript 的 Number 安全范围内可精确表示。

## Solution

[SourceCode](./solution.js)
