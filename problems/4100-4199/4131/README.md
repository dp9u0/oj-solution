# [4131] 解密消息

## Description


```md
https://leetcode.cn/problems/decrypt-the-message/description/
* algorithms
* Medium (66.59%)
* Dislikes: -
* Testcase Example:  '"abc#1"'
给你一个字符串 s，表示一条由一个或多个标记（token）组成的加密消息。
每个标记均由小写英文字母组成，后面紧跟一个 '#' 和一个表示其加密密钥的整数。标记之间用单个空格分隔。
要 解密 一个标记，将每个字母向 前 移动其密钥所指定的位数。字母表是循环的，因此将 'a' 向前移动一位会得到 'z'。
返回 解密后的消息 ，其中密钥已被移除，解密后的单词保持原有顺序，并用单个空格分隔。

示例 1:
输入: s = "abc#1"
输出: "zab"
解释:
标记 "abc#1" 的密钥为 1，因此每个字母都向前移动一位。
字母 'a' 循环到 'z'，而 'b' 和 'c' 分别变成 'a' 和 'b'。
因此，解密后的消息是 "zab"。
示例 2:
输入: s = "az#2 bcd#27"
输出: "yx abc"
解释:
标记 "az#2" 的密钥为 2，因此其字母向前移动两位，变成 "yx"。
标记 "bcd#27" 的密钥为 27，这等同于向前移动一位。其字母变成 "abc"。
因此，解密后的消息是 "yx abc"。

提示:
1 <= s.length <= 105
s 由小写英文字母、'#'、数字和空格组成。
标记之间恰好由一个空格分隔，且不含前导或尾随空格。
每个标记包含一个或多个小写英文字母，后面紧跟 '#' 以及一个在 [1, 109] 范围内的整数（不含前导零）。
Hint 1: Split the message into tokens, then separate each token into its word and encryption key.
Hint 2: Shifting by 26 positions leaves a letter unchanged, so reduce each key modulo 26.
Hint 3: Represent letters by integers from 0 to 25 and apply a backward circular shift. Join the decrypted words with single spaces.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given a string `s` representing an encrypted message composed of one or more tokens.

Each token consists of lowercase English letters followed by a `'#'` and an integer representing its encryption key. Tokens are separated by a single space.

To decrypt a token, shift each letter **forward** (cyclically) in the alphabet by the number of positions specified by its key — shifting `'a'` forward by one gives `'z'`.

Return the decrypted message with keys removed; decrypted words keep their original order and are separated by single spaces.

**Examples:**

```
Input: s = "abc#1"        ->  Output: "zab"
Input: s = "az#2 bcd#27"  ->  Output: "yx abc"
```

**Constraints:**

- `1 <= s.length <= 10^5`
- `s` consists of lowercase letters, `'#'`, digits and spaces.
- Tokens are separated by exactly one space, no leading/trailing spaces.
- Each token has one or more lowercase letters, then `'#'` and an integer in `[1, 10^9]` (no leading zeros).

---

## Approach

按空格切分 token，每个 token 以 `#` 分成单词和密钥两部分。字母表循环：`a` 前移 1 位到 `z`，即下标变化为 `(idx - key) mod 26`（前移 = 下标减小）。密钥可达 `10^9`，先 `mod 26` 再移位（26 的倍数不变）。解密后按原顺序用单空格拼接。

- 时间复杂度：O(n)。
- 空间复杂度：O(n)。
