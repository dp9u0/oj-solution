/*
 * @lc app=leetcode.cn id=3738 lang=javascript
 *
 * [3738] 替换至多一个元素后最长非递减子数组
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    const n = nums.length;
    const pref = new Array(n).fill(1);
    const suff = new Array(n).fill(1);
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) pref[i] = pref[i - 1] + 1;
    }
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) suff[i] = suff[i + 1] + 1;
    }
    let ans = 1;
    for (let i = 0; i < n; i++) {
        if (pref[i] > ans) ans = pref[i];
        if (suff[i] > ans) ans = suff[i];
    }
    for (let i = 0; i < n; i++) {
        const left = i > 0 ? pref[i - 1] : 0;
        const right = i < n - 1 ? suff[i + 1] : 0;
        const cand = i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]
            ? left + 1 + right
            : Math.max(left, right) + 1;
        if (cand > ans) ans = cand;
    }
    return ans;
};
// @lc code=end

// TEST:
console.log(longestSubarray([1,2,3,1,2])); // 4
console.log(longestSubarray([2,2,2,2,2])); // 5
console.log(longestSubarray([1])); // 1
console.log(longestSubarray([5,4,3,2,1])); // 2
console.log(longestSubarray([1,3,2,4])); // 4
console.log(longestSubarray([1,2,3,4])); // 4
console.log(longestSubarray([4,3,2,1,5,6,7])); // 5
console.log(longestSubarray([9,8,2,3,4,5,6,1])); // 6
