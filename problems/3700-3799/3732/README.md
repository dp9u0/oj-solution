# [3732] 一次替换后的三元素最大乘积

## Description


```md
https://leetcode.cn/problems/maximum-product-of-three-elements-after-one-replacement/description/
* algorithms
* Medium (64.56%)
* Likes:    6
* Dislikes: -
* Testcase Example:  '[-5,7,0]'
给你一个整数数组 nums。
你 必须 将数组中的 恰好一个 元素替换为范围 [-105, 105]（包含边界）内的 任意 整数。
在进行这一替换操作后，请确定从修改后的数组中选择 任意三个互不相同的下标 对应的元素所能得到的 最大乘积 。
返回一个整数，表示可以达到的 最大乘积 。

示例 1：
输入： nums = [-5,7,0]
输出： 3500000
解释：
用 -105 替换 0，可得数组 [-5, 7, -105]，其乘积为 (-5) * 7 * (-105) = 3500000。最大乘积为 3500000。
示例 2：
输入： nums = [-4,-2,-1,-3]
输出： 1200000
解释：
有两种方法可以达到最大乘积：
[-4, -2, -3] → 将 -2 替换为 105 → 乘积为 (-4) * 105 * (-3) = 1200000。
[-4, -1, -3] → 将 -1 替换为 105 → 乘积为 (-4) * 105 * (-3) = 1200000。
最大乘积为 1200000。
示例 3：
输入： nums = [0,10,0]
输出： 0
解释：
无论将哪个元素替换为另一个整数，数组始终会包含 0。因此，三个元素的乘积始终为 0，最大乘积为 0。

提示：
3 <= nums.length <= 105
-105 <= nums[i] <= 105
Hint 1: The answer is the product of the two largest values in nums and 105.

```

## Description (English)

You are given an integer array `nums`.

You **must** replace exactly one element of the array with any integer in the range `[-10^5, 10^5]` (inclusive).

After performing this replacement, determine the maximum product obtainable by choosing the elements at any three distinct indices of the modified array.

Return an integer denoting the maximum product that can be achieved.

Example 1:
Input: nums = [-5,7,0]
Output: 3500000
Explanation: Replace 0 with -10^5, giving [-5, 7, -10^5]; the product is (-5) * 7 * (-10^5) = 3500000.

Example 2:
Input: nums = [-4,-2,-1,-3]
Output: 1200000
Explanation: Replace -2 with 10^5; the product (-4) * 10^5 * (-3) = 1200000.

Example 3:
Input: nums = [0,10,0]
Output: 0
Explanation: The array always contains a 0 no matter what we replace, so the product of any three elements is 0.

Constraints:
- 3 <= nums.length <= 10^5
- -10^5 <= nums[i] <= 10^5

## Approach

必须替换恰好一个元素，但选出的三个下标**不必**包含被替换的那个。因此最优三元组有两种形态：

1. **包含被替换元素**：替换值取 `10^5`（配一对乘积为正的元素）或 `-10^5`（配一对乘积为负的元素）。
2. **不包含被替换元素**（n >= 4 时可行）：相当于取原数组的最大三元组乘积。

关键结论：形态 2 恒被形态 1 支配。设原数组最优三元组为 `x*y*z`，取其中绝对值乘积最大的一对 `p`，则 `|x*y*z| = |p| * |第三个| <= |p| * 10^5`。若 `p > 0`，用 `10^5 * p`（≥ 该值）；若 `p < 0`，用 `-10^5 * minPair`（`minPair <= p < 0`，得到 `10^5 * |p| ≥ |三元组|`）。且 `n >= 3` 保证任意一对之外必有可牺牲的元素用于替换。

所以答案只需在三个候选中取最大（`max1 >= max2` 为两个最大值，`min1 <= min2` 为两个最小值）：

- `10^5 * max(max1 * max2, min1 * min2)` —— 替换为 `10^5`，配「两个最大」或「两个最小（大负数）」
- `-10^5 * (min1 * max1)` —— 替换为 `-10^5`，配「一负一正」的负乘积对

一遍扫描维护 `max1/max2/min1/min2`，时间 O(n)、空间 O(1)。数值上限 `10^5 * 10^5 * 10^5 = 10^15`，在 JS 安全整数范围内。

## Solution

[SourceCode](./solution.js)
