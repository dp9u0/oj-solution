# [3738] 替换至多一个元素后最长非递减子数组

## Description


```md
https://leetcode.cn/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/
* algorithms
* Medium (34.50%)
* Likes:    8
* Dislikes: -
* Testcase Example:  '[1,2,3,1,2]'
给你一个整数数组 nums。
你被允许 最多 将数组中的一个元素替换为任何其他整数值。
返回在执行至多一次替换后，可以获得的 最长非递减子数组 的长度。
子数组 是数组中的一段连续的元素序列。
如果数组中的每个元素都大于或等于其前一个元素（如果存在），则称该数组为 非递减 的。

示例 1:
输入: nums = [1,2,3,1,2]
输出: 4
解释:
将 nums[3] = 1 替换为 3 得到数组 [1, 2, 3, 3, 2]。
最长非递减子数组是 [1, 2, 3, 3]，其长度为 4。
示例 2:
输入: nums = [2,2,2,2,2]
输出: 5
解释:
nums 中的所有元素都相等，因此它本身已是非递减的，整个 nums 构成一个长度为 5 的子数组。

提示:
1 <= nums.length <= 105
-109 <= nums[i] <= 109
Hint 1: Use prefix and suffix arrays
Hint 2: Create a prefix array where pref[i] denotes the maximum-length non-decreasing subarray ending at i
Hint 3: Create a suffix array where suff[i] denotes the maximum-length non-decreasing subarray starting at i
Hint 4: Let the initial maximum be max(max(pref), max(suff))
Hint 5: For each index i, try to combine the prefix ending at i - 1 and the suffix starting at i + 1 if possible; also consider the maximum without combining them

```

## Description (English)

You are given an integer array `nums`.

You are allowed to replace **at most** one element in the array with any other integer value.

Return the length of the **longest non-decreasing subarray** that can be obtained after performing at most one replacement.

A subarray is a contiguous non-empty sequence of elements within an array.

An array is said to be non-decreasing if each element is greater than or equal to its previous element (if one exists).

Example 1:
Input: nums = [1,2,3,1,2]
Output: 4
Explanation: Replace nums[3] = 1 with 3 to get [1, 2, 3, 3, 2]. The longest non-decreasing subarray is [1, 2, 3, 3], with length 4.

Example 2:
Input: nums = [2,2,2,2,2]
Output: 5
Explanation: All elements are equal, so nums is already non-decreasing and the whole array forms a subarray of length 5.

Constraints:
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9

## 思路

前后缀分解(预处理 + 枚举替换位置):

1. `pref[i]`:以 `i` 结尾的最长非递减子数组长度(`nums[i] >= nums[i-1]` 时 `pref[i] = pref[i-1] + 1`,否则为 1)。
2. `suff[i]`:以 `i` 开头的最长非递减子数组长度(`nums[i] <= nums[i+1]` 时 `suff[i] = suff[i+1] + 1`,否则为 1)。
3. 不做替换时的答案:`max(max(pref), max(suff))`。
4. 枚举被替换的位置 `i`:
   - `left = pref[i-1]`(无则 0),`right = suff[i+1]`(无则 0)。
   - 若 `nums[i-1] <= nums[i+1]`,替换 `nums[i]` 为两者之间的值可同时衔接两侧,候选 `left + 1 + right`。
   - 否则替换 `nums[i]` 只能衔接一侧,候选 `max(left, right) + 1`。

由于可替换为任意整数,`i=0` 与 `i=n-1` 的边界情况被统一公式自然覆盖(另一侧长度为 0)。整体时间 O(n)、空间 O(n)。

## Solution

[SourceCode](./solution.js)
