# [2060] 同源字符串检测

## Description


```md
https://leetcode.cn/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/
* algorithms
* Hard (42.58%)
* Likes:    43
* Dislikes: -
* Testcase Example:  '"internationalization"\n"i18n"'
原字符串由小写字母组成，可以按下述步骤编码：
任意将其 分割 为由若干 非空 子字符串组成的一个 序列 。
任意选择序列中的一些元素（也可能不选择），然后将这些元素替换为元素各自的长度（作为一个数字型的字符串）。
重新 顺次连接 序列，得到编码后的字符串。
例如，编码 "abcdefghijklmnop" 的一种方法可以描述为：
将原字符串分割得到一个序列：["ab", "cdefghijklmn", "o", "p"] 。
选出其中第二个和第三个元素并分别替换为它们自身的长度。序列变为 ["ab", "12", "1", "p"] 。
重新顺次连接序列中的元素，得到编码后的字符串："ab121p" 。
给你两个编码后的字符串 s1 和 s2 ，由小写英文字母和数字 1-9 组成。如果存在能够同时编码得到 s1 和 s2 原字符串，返回 true ；否则，返回 false。
注意：生成的测试用例满足 s1 和 s2 中连续数字数不超过 3 。

示例 1：
输入：s1 = "internationalization", s2 = "i18n"
输出：true
解释："internationalization" 可以作为原字符串
- "internationalization"
-> 分割：      ["internationalization"]
-> 不替换任何元素
-> 连接：      "internationalization"，得到 s1
- "internationalization"
-> 分割：      ["i", "nternationalizatio", "n"]
-> 替换：      ["i", "18",                 "n"]
-> 连接：      "i18n"，得到 s2
示例 2：
输入：s1 = "l123e", s2 = "44"
输出：true
解释："leetcode" 可以作为原字符串
- "leetcode"
-> 分割：       ["l", "e", "et", "cod", "e"]
-> 替换：       ["l", "1", "2",  "3",   "e"]
-> 连接：       "l123e"，得到 s1
- "leetcode"
-> 分割：       ["leet", "code"]
-> 替换：       ["4",    "4"]
-> 连接：       "44"，得到 s2
示例 3：
输入：s1 = "a5b", s2 = "c5b"
输出：false
解释：不存在这样的原字符串
- 编码为 s1 的字符串必须以字母 'a' 开头
- 编码为 s2 的字符串必须以字母 'c' 开头
示例 4：
输入：s1 = "112s", s2 = "g841"
输出：true
解释："gaaaaaaaaaaaas" 可以作为原字符串
- "gaaaaaaaaaaaas"
-> 分割：       ["g", "aaaaaaaaaaaa", "s"]
-> 替换：       ["1", "12",           "s"]
-> 连接：       "112s"，得到 s1
- "gaaaaaaaaaaaas"
-> 分割：       ["g", "aaaaaaaa", "aaaa", "s"]
-> 替换：       ["g", "8",        "4",    "1"]
-> 连接         "g841"，得到 s2
示例 5：
输入：s1 = "ab", s2 = "a2"
输出：false
解释：不存在这样的原字符串
- 编码为 s1 的字符串由两个字母组成
- 编码为 s2 的字符串由三个字母组成

提示：
1 <= s1.length, s2.length <= 40
s1 和 s2 仅由数字 1-9 和小写英文字母组成
s1 和 s2 中连续数字数不超过 3
Hint 1: For s1 and s2, divide each into a sequence of single alphabet strings and digital strings. The problem now becomes comparing if two sequences are equal.
Hint 2: A single alphabet string has no variation, but a digital string has variations. For example: "124" can be interpreted as 1+2+4, 12+4, 1+24, and 124 wildcard characters.
Hint 3: There are four kinds of comparisons: a single alphabet vs another; a single alphabet vs a number, a number vs a single alphabet, and a number vs another number. In the case of a number vs another (a single alphabet or a number), can you decrease the number by the min length of both?
Hint 4: There is a recurrence relation in the search which ends when either a single alphabet != another, or one sequence ran out, or both sequences ran out.

```

## Solution

[SourceCode](./solution.js)

## English Translation

The original string consists of lowercase English letters and can be encoded by the following steps:

1. Arbitrarily **split** it into a **sequence** of some number of **non-empty** substrings.
2. Arbitrarily choose some elements (possibly none) of the sequence, and replace each chosen element with its length (as a numeric string).
3. Concatenate the sequence back to obtain the encoded string.

For example, one way to encode "abcdefghijklmnop" is:

- Split it into the sequence: ["ab", "cdefghijklmn", "o", "p"].
- Choose the second and third elements and replace them with their lengths. The sequence becomes ["ab", "12", "1", "p"].
- Concatenate the sequence to get the encoded string "ab121p".

You are given two encoded strings s1 and s2, consisting of lowercase English letters and digits 1-9. Return true if there exists an original string that could be encoded as both s1 and s2; otherwise, return false.

Note: The generated test cases satisfy that the number of consecutive digits in s1 and s2 does not exceed 3.

Constraints:

- 1 <= s1.length, s2.length <= 40
- s1 and s2 consist of digits 1-9 and lowercase English letters only.
- The number of consecutive digits in s1 and s2 does not exceed 3.

## Approach

记忆化搜索 + 长度差（diff）。

把两个编码串看作对同一原串的两种编码：字母是字面量（必须逐位对应），数字串是通配符（吸收任意长度的子串，且可按任意方式切成若干 1~3 位的连续块，总消耗长度为各块数值之和，如 "124" 可解释为 124、1+24、12+4、1+2+4）。

状态 `dfs(i, j, diff)`：s1[0..i) 已覆盖原串前 a 个字符，s2[0..j) 已覆盖前 b 个字符，diff = a - b。

- `diff > 0`（s1 领先）：s2 继续消耗原串字符（字母耗 1 个，数字串按块解析耗块值），diff 随之减小；消耗可过冲到负值，再由 s1 追回。领先侧领先的部分必由其数字吸收，因此追赶侧的字母无需与对方比较。
- `diff < 0`：对称地由 s1 追赶。
- `diff == 0`：两侧对齐。若两侧均为字母则必须相等；若一侧为数字则枚举该数字串的块切分，消耗后产生非零 diff。

两串同时耗尽且 diff == 0 时返回 true。用哈希表记忆化 (i, j, diff)；可达 diff 有界（任一侧数字串可解析出的总长度 ≤ 999×13 + 9 = 12996），状态数 O(n·m·D)，n, m ≤ 40 下为多项式小规模。

验证样例：`"1a"` 与 `"b1"` → true（原串 "ba"），覆盖了字母被对方数字吸收的关键场景。
