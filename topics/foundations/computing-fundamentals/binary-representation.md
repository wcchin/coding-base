# Binary representation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Integers](../../representation/values-and-data-types/integers.md), [Computer and memory](computer-and-memory.md).

## Overview

Binary representation uses two digits, 0 and 1, to encode information. A bit is a binary digit; a byte conventionally consists of eight bits.

## Motivation

Computers represent numbers, text and instructions with bits. The interpretation of a bit pattern depends on its encoding and context.

## Concept

Binary positional notation uses powers of two. For the unsigned binary pattern 1011, the place values are 8, 4, 2 and 1, giving 8+0+2+1=11. An unsigned n-bit representation can encode integers from 0 to 2^n−1. Signed integer encodings, floating-point formats and character encodings use additional rules. Python integers are not restricted to a fixed machine-word size; `bin` produces a textual binary representation; `int(text, 2)` parses binary numeral text.

## Implementation

```python
print(bin(11))
print(int("1011", 2))
print(format(11, "08b"))
```

Expected output:

```text
0b1011
11
00001011
```

## Examples

| Bit position | 3 | 2 | 1 | 0 |
|---|---:|---:|---:|---:|
| Weight | 8 | 4 | 2 | 1 |
| Bit | 1 | 0 | 1 | 1 |
| Contribution | 8 | 0 | 2 | 1 |

The prefix `0b` indicates a binary numeral in Python; formatting to eight digits adds leading zeros for display. The string "1011" is not itself the integer 11 until parsed using base 2.

![Four binary positions 1, 0, 1, 1 with respective weights 8, 4, 2, 1; the contributions sum to decimal 11.](../../../assets/diagrams/binary-place-values.svg)

## Common mistakes

Do not read a binary numeral as decimal. Leading zeros can express a chosen width but do not change the unsigned value. A sequence of bits has no unique meaning without specifying its encoding.

## Practice

### Modify — Apply the concept

Convert 13 to binary and interpret the binary numeral 11001.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(bin(11))%0Aprint(int(%221011%22%2C%202))
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Replace the decimal integer and the binary string independently.
:::

:::{admonition} Solution / self-check
:class: dropdown
0b1101 and 25.
:::

## Related topics

- [Integers](../../representation/values-and-data-types/integers.md)
- [Floating-point numbers](../../representation/values-and-data-types/floating-point-numbers.md)
- [Computer and memory](computer-and-memory.md)
