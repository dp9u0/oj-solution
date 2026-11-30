/*
 * @lc app=leetcode.cn id=1201 lang=javascript
 *
 * [1201] 丑数 III
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
  const gcd = (x, y) => {
    while (y !== 0n) {
      [x, y] = [y, x % y];
    }
    return x;
  };
  const lcm = (x, y) => (x / gcd(x, y)) * y;

  const ba = BigInt(a), bb = BigInt(b), bc = BigInt(c);
  const lab = lcm(ba, bb);
  const lac = lcm(ba, bc);
  const lbc = lcm(bb, bc);
  const labc = lcm(lab, bc);

  // [1, m] 内丑数个数（容斥原理）
  const count = (m) => {
    const bm = BigInt(m);
    return Number(
      bm / ba + bm / bb + bm / bc - bm / lab - bm / lac - bm / lbc + bm / labc
    );
  };

  let lo = 1, hi = 2 * 10 ** 9;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (count(mid) >= n) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
};
// @lc code=end

// TEST:
console.log(nthUglyNumber(3, 2, 3, 5)); // 4
console.log(nthUglyNumber(4, 2, 3, 4)); // 6
console.log(nthUglyNumber(5, 2, 11, 13)); // 10
console.log(nthUglyNumber(1, 1, 1, 1)); // 1
console.log(nthUglyNumber(1000000000, 2, 217983653, 348379971)); // 1999999984
console.log(nthUglyNumber(7, 1, 3, 5)); // 7
