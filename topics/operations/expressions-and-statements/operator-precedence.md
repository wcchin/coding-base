# Operator precedence

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Arithmetic operations](arithmetic-operations.md)

## Overview

Operator precedence determines which operations bind more tightly in an expression; parentheses make grouping explicit.

## Motivation

An otherwise correct formula can produce a wrong result if its grouping is unintended.

## Concept

Parentheses determine explicit grouping; exponentiation binds before multiplication, division and remainder in common arithmetic expressions; multiplication and division bind before addition and subtraction. Operators at the same arithmetic level generally associate left to right, but exponentiation associates right to left. Unary minus and exponentiation interact: -2**2 means -(2**2).

## Implementation

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 ** 2)
```

Expected output:

```text
14
20
512
```

## Examples

For a mean of two values, (8 + 12) / 2 gives 10. Without parentheses 8 + 12 / 2 gives 14 because division occurs before addition.

## Common mistakes

Do not rely on memory for complex formulas: parentheses can document intended grouping.

## Practice

### Predict — Apply the concept

Predict both results and correct the first formula to compute a mean.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(8%20%2B%2012%20%2F%202)%0Aprint((8%20%2B%2012)%20%2F%202)
:width: 100%
:title: Predict — Operator precedence
:::

:::{admonition} Hint
:class: dropdown
Division binds more strongly than addition.
:::

:::{admonition} Solution / self-check
:class: dropdown
14.0 and 10.0; parenthesize the sum.
:::

## Related topics

- [Expressions and statements](expressions-and-statements.md)
- [Logical operations](logical-operations.md)
