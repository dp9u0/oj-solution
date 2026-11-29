/*
 * @lc app=leetcode.cn id=1357 lang=javascript
 *
 * [1357] 每隔 n 个顾客打折
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.priceMap = new Map();
    for (let i = 0; i < products.length; i++) {
        this.priceMap.set(products[i], prices[i]);
    }
    this.count = 0;
};

/**
 * @param {number[]} product
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    let bill = 0;
    for (let i = 0; i < product.length; i++) {
        bill += this.priceMap.get(product[i]) * amount[i];
    }
    this.count++;
    if (this.count % this.n === 0) {
        bill -= (bill * this.discount) / 100;
    }
    return bill;
};

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
// @lc code=end

// TEST:
const assert = require('assert');

// Case 1: example from problem
let cashier = new Cashier(3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100]);
assert.strictEqual(cashier.getBill([1, 2], [1, 2]), 500.0);
assert.strictEqual(cashier.getBill([3, 7], [10, 10]), 4000.0);
assert.strictEqual(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]), 800.0);
assert.strictEqual(cashier.getBill([4], [10]), 4000.0);
assert.strictEqual(cashier.getBill([7, 3], [10, 10]), 4000.0);
assert.strictEqual(cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]), 7350.0);
assert.strictEqual(cashier.getBill([2, 3, 5], [5, 3, 2]), 2500.0);

// Case 2: n = 1, every bill discounted
cashier = new Cashier(1, 25, [10], [100]);
assert.strictEqual(cashier.getBill([10], [1]), 75);
assert.strictEqual(cashier.getBill([10], [2]), 150);

// Case 3: discount = 0, never changes bill
cashier = new Cashier(2, 0, [5, 6], [10, 20]);
assert.strictEqual(cashier.getBill([5], [1]), 10);
assert.strictEqual(cashier.getBill([6], [1]), 20);

// Case 4: counting wraps correctly past multiple periods
cashier = new Cashier(3, 50, [1, 2, 3], [10, 20, 30]);
assert.strictEqual(cashier.getBill([1], [1]), 10);   // count 1, no discount
assert.strictEqual(cashier.getBill([2], [1]), 20);   // count 2, no discount
assert.strictEqual(cashier.getBill([3], [1]), 15);   // count 3, 50% off -> 15
assert.strictEqual(cashier.getBill([1], [1]), 10);   // count 4, restart
assert.strictEqual(cashier.getBill([2], [1]), 20);   // count 5
assert.strictEqual(cashier.getBill([3], [2]), 30);   // count 6, 60*0.5 = 30

// Case 5: discount = 100 makes discounted bill free
cashier = new Cashier(2, 100, [1, 2], [50, 80]);
assert.strictEqual(cashier.getBill([1], [2]), 100); // count 1
assert.strictEqual(cashier.getBill([2], [3]), 0);   // count 2, 240 -> 0

console.log('All tests passed');
