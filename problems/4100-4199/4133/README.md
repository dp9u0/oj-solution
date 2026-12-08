# [4133] 最长镜像子序列

## Description


```md
https://leetcode.cn/problems/longest-mirror-subsequence/description/
* algorithms
* Hard (54.58%)
* Dislikes: -
* Testcase Example:  '[4,-5,9,2,3,-4]\r'
给你一个整数数组 nums。
如果一个 非空子序列 的 前半部分 之和等于其 后半部分 之和，则称其为 镜像子序列 。
对于长度为 奇数 的子序列，在比较两部分之和时忽略 正中间 的元素。特别地，长度为 1 的子序列始终是镜像子序列。
返回一个整数，表示 nums 中 最长镜像子序列 的长度。
子序列 是指从另一个数组中删除一些或不删除元素，且不改变剩余元素顺序所得到的新数组。

示例 1:
输入: nums = [4,-5,9,2,3,-4]
输出: 5
解释:
其中一个最长镜像子序列是 [4, -5, 9, 3, -4]。
它的前半部分是 [4, -5]，和为 4 + (-5) = -1。
中间元素 9 被忽略。
它的后半部分是 [3, -4]，和为 3 + (-4) = -1。
因此，该子序列是一个长度为 5 的镜像子序列。
示例 2:
输入: nums = [1,2,1,2]
输出: 4
解释:
整个数组就是一个镜像子序列。
它的前半部分是 [1, 2]，和为 1 + 2 = 3。
它的后半部分是 [1, 2]，和为 1 + 2 = 3。
由于两部分之和相等，所以答案是 4。
示例 3:
输入: nums = [1,2,3]
输出: 1
解释:
不存在长度为 2 或 3 的镜像子序列，因此答案是 1。

提示:
1 <= nums.length <= 50
-20 <= nums[i] <= 20
Hint 1: Try every possible position to split the array into a left part and a right part. To form an even-length mirror subsequence, select the same number of elements from each part so that their sums are equal.
Hint 2: Build prefix and suffix subset-sum DP tables that track both the number of selected elements and their sum. The small element values keep the sum range manageable.
Hint 3: For each split, find the largest count c for which some sum is reachable using c elements on both sides. This gives a candidate length of 2c.
Hint 4: For odd lengths, choose an element as the ignored middle. Match states using elements strictly before and strictly after it, giving a candidate length of 2c + 1.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

A non-empty subsequence is a **mirror subsequence** if the sum of its first half equals the sum of its second half. For odd-length subsequences the middle element is ignored when comparing; in particular, every length-1 subsequence is a mirror subsequence.

Return the length of the longest mirror subsequence of `nums`.

**Examples:**

```
Input: nums = [4,-5,9,2,3,-4]  ->  Output: 5   // [4,-5, | 9 |, 3,-4]
Input: nums = [1,2,1,2]        ->  Output: 4
Input: nums = [1,2,3]          ->  Output: 1
```

**Constraints:** `1 <= nums.length <= 50`, `-20 <= nums[i] <= 20`

---

## Approach

**按分割点 + 子集和计数 DP**（n≤50、|v|≤20，和域 [-1000,1000] 完全可控）：

- `L[p][c][s]`：前 p 个元素中选 c 个、和为 s 是否可达；`R[p][c][s]`：后缀 `p..n-1` 同理。逐层增量构建，O(n²·R)。
- **偶数长度**：镜像子序列两半之间必有某个分割点 p（左半全部取自 `[0,p)`，右半取自 `[p,n)`）。对每个 p，找最大 c 使存在 s 满足 `L[p][c][s] && R[p][c][s]`，候选 `2c`。
- **奇数长度**：枚举被忽略的中间元素下标 m，左侧用 `L[m]`、右侧用 `R[m+1]`（严格不含 m），同法找最大 c，候选 `2c+1`。
- 答案至少为 1（长度 1 恒为镜像）。

- 时间复杂度：O(n²·R)，R = 2001（≈ 10^7）。
- 空间复杂度：O(n²·R)。
