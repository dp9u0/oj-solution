# [4140] 统计数位和相等且满足下标间距的数对

## Description


```md
https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/
* algorithms
* Medium (59.72%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '[12,21,30,3]\r\n1\r'
给你一个长度为 n 的整数数组 nums 和一个整数 d。
如果下标对 (i, j) 满足以下条件，则称它是 有效 下标对：
0 <= i < j < n
j - i >= d
nums[i] 和 nums[j] 的数位和相等。
返回有效下标对的 数量。

示例 1：
输入： nums = [12,21,30,3], d = 1
输出： 6
解释：
nums 中各元素的数位和依次为 [3, 3, 3, 3]。
如果下标对 (i, j) 对应的两个元素的数位和相等，且 j - i >= 1，则该下标对是有效下标对。
有效下标对如下：
当 i = 0 时，有 (0, 1)、(0, 2)、(0, 3)
当 i = 1 时，有 (1, 2)、(1, 3)
当 i = 2 时，有 (2, 3)
因此，答案为 6。
示例 2：
输入： nums = [13,23,5,31], d = 2
输出： 1
解释：
nums 中各元素的数位和依次为 [4, 5, 5, 4]。
如果下标对 (i, j) 对应的两个元素的数位和相等，且 j - i >= 2，则该下标对是有效下标对。
唯一有效下标对是 (0, 3)。因此，答案为 1。
示例 3：
输入： nums = [5], d = 1
输出： 0
解释：
由于数组中只有一个元素，不存在满足 0 <= i < j < n 的下标对 (i, j)。
因此，答案为 0。

提示：
1 <= n == nums.length <= 105
1 <= nums[i] <= 109
1 <= d <= n
Hint 1: Precompute the sum of digits of each element.
Hint 2: Iterate over the right endpoint j of each pair while maintaining a frequency table of digit sums for indices i <= j - d.
Hint 3: Before processing each j >= d, insert the digit sum of nums[j - d] into the frequency table. Then add the frequency of the digit sum of nums[j] to the answer.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums` of length `n` and an integer `d`.

An index pair `(i, j)` is **valid** if:
- `0 <= i < j < n`
- `j - i >= d`
- `nums[i]` and `nums[j]` have equal digit sums.

Return the number of valid pairs.

**Examples:**

```
Input: nums = [12,21,30,3], d = 1  ->  Output: 6
Input: nums = [13,23,5,31], d = 2  ->  Output: 1
Input: nums = [5], d = 1           ->  Output: 0
```

**Constraints:** `1 <= n <= 10^5`, `1 <= nums[i] <= 10^9`, `1 <= d <= n`

---

## Approach

预处理每个元素的数位和。从左到右枚举右端点 `j`：当 `j >= d` 时把 `nums[j-d]` 的数位和加入频次表（它刚好成为第一个满足 `i <= j - d` 的左端点候选），随后把频次表中 `digitSum(nums[j])` 的计数累加进答案。每个左端点在 `j = i + d` 时恰好入表一次，天然满足 `j - i >= d`。

- 时间复杂度：O(n · s)，s 为数位长度 ≤ 10。
- 空间复杂度：O(n)。
