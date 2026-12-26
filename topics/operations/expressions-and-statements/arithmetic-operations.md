# Arithmetic operations

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Integers](../../representation/values-and-data-types/integers.md), [Floating-point numbers](../../representation/values-and-data-types/floating-point-numbers.md)

## Overview

Arithmetic operators combine numeric values using rules such as addition, subtraction, multiplication, division and exponentiation.

## Motivation

They express calculations for measurements, budgets and counts.

## Concept

Python provides +, -, *, /, //, %, **. True division / produces a float for integer operands; // is floor division, rounding towards negative infinity; % gives the corresponding remainder so a == (a//b)*b + a%b for integers and nonzero b. ** raises a number to a power. Division by zero is invalid.

## Implementation

```python
print(17 / 5)
print(17 // 5, 17 % 5)
print(2 ** 3)
print(-7 // 3, -7 % 3)
```

Expected output:

```text
3.4
3 2
8
-3 2
```

## Examples

With 17 objects and boxes of size 5, there are three full boxes and two remaining. For non-negative integer counts and a positive capacity, floor division counts the full boxes and modulo counts the leftovers. Negative floor division is not truncation towards zero.

```python
objects = 17
capacity = 5
full = objects // capacity
remaining = objects % capacity
print(full, remaining)
print(full * capacity + remaining)
```

Expected output: `3 2` and `17` on separate lines. Reconstructing the original count is one check on the result. Also test distinct cases: zero objects, an exact fit and one extra object.

| Objects (capacity 5) | Full boxes | Leftovers |
|---:|---:|---:|
| 0 | 0 | 0 |
| 5 | 1 | 0 |
| 6 | 1 | 1 |
| 17 | 3 | 2 |

Choose positive capacity; a zero divisor is outside this problem's valid input. For grouping arithmetic, see [operator precedence](operator-precedence.md).

## Common mistakes

Do not use ^ for powers: it is bitwise XOR. Do not confuse / with // or multiply strings when numeric arithmetic is intended.

## Practice

### Modify — Apply the concept

Find the number of full buses and remaining passengers for 53 people and capacity 12.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=people%20%3D%2017%0Acapacity%20%3D%205%0Aprint(people%20%2F%2F%20capacity%2C%20people%20%25%20capacity)
:width: 100%
:title: Modify — Arithmetic operations
:::

:::{admonition} Hint
:class: dropdown
Use both quotient and remainder.
:::

:::{admonition} Solution / self-check
:class: dropdown
4 5.
:::

## Related topics

- [Operator precedence](operator-precedence.md)
- [Type conversion](../../representation/values-and-data-types/type-conversion.md)
