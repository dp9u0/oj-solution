# [101239] 找出镜像例外

## Description


```md
https://leetcode.cn/problems/find-the-mirror-exception/description/
* algorithms
* Easy (68.39%)
* Dislikes: -
* Testcase Example:  '[19,18,18,18,91]'
给你一个整数数组 nums。
如果将 nums 中某个整数的各位数字反转（忽略反转后的前导零）后，得到的整数不在 nums 中，那么该整数是一个 镜像例外。
返回镜像例外的 值。如果不存在镜像例外，则返回 -1。
题目保证，在 nums 中至多有一个值是镜像异常的，即使该值出现多次。

示例 1：
输入： nums = [19,18,18,18,91]
输出： 18
解释：
nums 中不同的整数有 18、19 和 91。
19 反转后得到 91，91 在 nums 中。
91 反转后得到 19，19 在 nums 中。
18 反转后得到 81，81 不在 nums 中。
因此，18 是镜像例外。
示例 2：
输入： nums = [7]
输出： -1
解释：
7 反转后仍为 7，7 在 nums 中。
因此，不存在镜像例外，返回 -1。

提示：
1 <= nums.length <= 100
1 <= nums[i] <= 100
题目保证，按 不同的值 计，nums 中 至多 有一个镜像例外。

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

If reversing the digits of some integer in `nums` (ignoring leading zeros after the reversal) yields an integer that is **not** in `nums`, then that integer is a **mirror exception**.

Return the value of the mirror exception. If no mirror exception exists, return `-1`.

It is guaranteed that at most one value in `nums` is a mirror exception, even if that value appears multiple times.

**Example 1:**

```
Input: nums = [19,18,18,18,91]
Output: 18
Explanation:
The distinct integers in nums are 18, 19 and 91.
19 reversed is 91, which is in nums.
91 reversed is 19, which is in nums.
18 reversed is 81, which is not in nums.
Therefore, 18 is the mirror exception.
```

**Example 2:**

```
Input: nums = [7]
Output: -1
Explanation:
7 reversed is still 7, which is in nums.
Therefore no mirror exception exists, return -1.
```

**Constraints:**

- `1 <= nums.length <= 100`
- `1 <= nums[i] <= 100`
- It is guaranteed that, counting by **distinct values**, `nums` contains **at most one** mirror exception.

---

## Approach

对每个不同的值 v，计算其数字反转（数值上反转，前导零自然被忽略，如 10 → 1、100 → 1）。若反转结果不在 `nums` 的值集合中，v 即为镜像例外，直接返回 v；遍历结束仍未找到则返回 -1。

用 Set 存放所有值实现 O(1) 查询。题目保证至多存在一个镜像例外，因此遍历到即可返回。

- 时间复杂度：O(n · d)，n 为数组长度，d 为数字位数（≤ 3）。
- 空间复杂度：O(n)。
