/*
 * @lc app=leetcode.cn id=2086 lang=javascript
 *
 * [2086] 喂食仓鼠的最小食物桶数
 */

// @lc code=start
/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
  const n = hamsters.length;
  const arr = hamsters.split('');
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (arr[i] !== 'H') continue;
    // already fed by a bucket placed at i - 1
    if (i > 0 && arr[i - 1] === 'B') continue;
    // prefer placing to the right: it can also feed the hamster at i + 2
    if (i + 1 < n && arr[i + 1] === '.') {
      arr[i + 1] = 'B';
      count++;
    } else if (i > 0 && arr[i - 1] === '.') {
      arr[i - 1] = 'B';
      count++;
    } else {
      return -1;
    }
  }
  return count;
};
// @lc code=end

// TEST:
console.log(minimumBuckets('H..H') === 2);
console.log(minimumBuckets('.H.H.') === 1);
console.log(minimumBuckets('.HHH.') === -1);
console.log(minimumBuckets('H') === -1);
console.log(minimumBuckets('.') === 0);
console.log(minimumBuckets('H.H') === 1);
console.log(minimumBuckets('HH') === -1);
console.log(minimumBuckets('.H.H..H') === 2);
console.log(minimumBuckets('..H..H..H') === 3);
