# [4132] 重新排列有效前缀和

## Description


```md
https://leetcode.cn/problems/valid-prefix-sum-rearrangement/description/
* algorithms
* Medium (23.34%)
* Dislikes: -
* Testcase Example:  '[3,1,4,2]\n5'
给你一个整数数组 nums 和一个整数 k。
如果 nums 的某个 重新排列 中，没有任何一个 前缀 和 等于 k，则称该重新排列是 有效 的。
返回 nums 的 任意 一个有效重新排列。如果不存在有效的重新排列，则返回一个 空 数组。
数组的 前缀 是指从数组开头开始并延伸到数组中任意位置的子数组。
子数组 是数组中连续的 非空 元素序列。

示例 1:
输入: nums = [3,1,4,2], k = 5
输出: [1,2,3,4]
解释:
nums 的有效重新排列之一是 [1, 2, 3, 4]。
该排列的前缀和分别为 1、3、6 和 10，其中没有一个等于 k = 5。
示例 2:
输入: nums = [1,2,3], k = 6
输出: []
解释:
nums 的所有元素之和为 6，因此无论如何重新排列，整个数组的前缀和始终为 6。
因此，不存在有效的重新排列，答案为空数组。

提示:
1 <= nums.length <= 105
1 <= nums[i] <= 109
1 <= k <= 1014
Hint 1: All elements are positive, so prefix sums are strictly increasing. At most one prefix can have sum k.
Hint 2: If the total sum equals k, no rearrangement works. If every element is equal, can rearranging change any prefix sum?
Hint 3: Sort the array and locate a prefix ending at index i whose sum equals k.
Hint 4: If nums[i] differs from the last element, swap them. Why does this eliminate the forbidden prefix without creating another?
Hint 5: Otherwise, every element after i equals nums[i]. If the first element is smaller, swap the first and last elements. Use positivity to show that earlier prefix sums still remain below k.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums` and an integer `k`.

A rearrangement of `nums` is **valid** if no **prefix** of it has a sum equal to `k`.

Return any valid rearrangement of `nums`, or an empty array if none exists.

**Examples:**

```
Input: nums = [3,1,4,2], k = 5  ->  Output: [1,2,3,4]
Input: nums = [1,2,3], k = 6    ->  Output: []
```

**Constraints:**

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
- `1 <= k <= 10^14`

---

## Approach

元素全为正 → 任意排列的前缀和都**严格递增** → 至多一个前缀和等于 k。升序排序后：

1. 总和 = k → 整段前缀必为 k，无解，返回 `[]`。
2. 找到唯一使前缀和 = k 的末尾下标 `i`（不存在则排序结果本身有效，直接返回）。
3. 若 `nums[n-1] != nums[i]`：交换 `i` 与 `n-1`。此后缀和段（`i..n-2`）整体加上 `nums[n-1]-nums[i] > 0`，严格大于 k；`i` 之前的前缀不变仍小于 k；总和不变 ≠ k。有效。
4. 否则 `i..n-1` 全相等；若 `nums[0] != nums[i]`：交换首尾。`t < i` 的新前缀和 = `k - (nums[t+1..i-1] 之和) - nums[0] < k`；`i..n-2` 段加上 `nums[i]-nums[0] > 0` 仍 > k；总和不变。有效。
5. 否则所有元素相等，任意排列的前缀和都相同且命中 k，返回 `[]`。

- 时间复杂度：O(n log n)（排序）。
- 空间复杂度：O(log n)。
