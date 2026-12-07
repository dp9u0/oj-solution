/*
 * @lc app=leetcode.cn id=4130 lang=javascript
 *
 * [4130] 获得糖果需要的时间
 */

// @lc code=start
/**
 * @param {number} numAdults
 * @param {number} numChildren
 * @return {number}
 */
var candyDistribution = function (numAdults, numChildren) {
  let children = numChildren + 1; // 含队尾的 Bob
  let adults = numAdults;
  for (let t = 0; ; t += 5) {
    const cStart = children;
    const cTake = Math.min(children, 8);
    children -= cTake;
    const aTake = Math.min(adults, 4);
    adults -= aTake;
    // 空额转给对方队列（人数不足的队列此时必已为空，顺序无影响）
    adults -= Math.min(adults, 8 - cTake);
    children -= Math.min(children, 4 - aTake);
    if (children === 0) return t; // 儿童队清空 => 队尾 Bob 已领糖
  }
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(candyDistribution(9, 15), 5);
  strictEqual(candyDistribution(6, 16), 5);
  strictEqual(candyDistribution(7, 3), 0);
  // 无儿童：Bob 是队首，t=0 直接领糖
  strictEqual(candyDistribution(100, 0), 0);
  // 无成人：t=0 发 8，之后每袋 8+4 空额=12，101 人 => 40 分钟清空
  strictEqual(candyDistribution(0, 100), 40);
  // 成人很少：空额转给儿童队加速
  strictEqual(candyDistribution(1, 11), 5);

  // 与逐人出队的慢速模拟交叉验证（每袋：各领 8/4 份额，空额转对方队，剩余作废）
  const brute = (numAdults, numChildren) => {
    let childQ = new Array(numChildren + 1).fill('c'); // 队尾是 Bob
    childQ[childQ.length - 1] = 'bob';
    let adultQ = new Array(numAdults).fill('a');
    for (let t = 0; ; t += 5) {
      let rest = 12;
      const takeC = Math.min(childQ.length, 8);
      childQ.splice(0, takeC);
      rest -= takeC;
      const takeA = Math.min(adultQ.length, 4);
      adultQ.splice(0, takeA);
      rest -= takeA;
      // 两队份额的空额转给对方：人数不足的队此时必为空，转到仍有人的一队
      if (childQ.length > 0) {
        const n = Math.min(childQ.length, rest);
        childQ.splice(0, n);
        rest -= n;
      } else if (adultQ.length > 0) {
        const n = Math.min(adultQ.length, rest);
        adultQ.splice(0, n);
        rest -= n;
      }
      // Bob 在儿童队队尾：儿童队清空即 Bob 已领糖
      if (childQ.length === 0) return t;
    }
  };
  for (let a = 0; a <= 20; a++) {
    for (let c = 0; c <= 20; c++) {
      strictEqual(candyDistribution(a, c), brute(a, c), `a=${a} c=${c}`);
    }
  }

  console.log('All local tests passed.');
}
