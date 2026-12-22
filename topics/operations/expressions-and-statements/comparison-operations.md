# Comparison operations

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Expressions and statements](expressions-and-statements.md)

## Overview

Comparison operators test relationships between values and produce Boolean results.

## Motivation

A program can determine whether an observation crosses a threshold, a label matches, or a measurement is within bounds.

## Concept

Use == and != for equality and inequality; <, <=, >, >= for ordering when types support it. Numeric comparisons follow numeric value; strings compare lexicographically by Unicode code points, not numeric value. Python supports chained comparisons such as 0 <= score <= 100. Assignment = is not comparison.

## Implementation

```python
score = 60
print(score >= 60)
print(score > 60)
print(0 <= score <= 100)
print("10" < "2")
```

Expected output:

```text
True
False
True
True
```

## Examples

A rule with a minimum score of 60 includes the boundary: >= is appropriate. A strict threshold excludes it. Numeric 10 is greater than 2, but the strings compare starting with '1' and '2'.

## Common mistakes

Compare compatible types and deliberately select inclusive versus exclusive boundaries.

## Practice

### Modify — Apply the concept

Check whether a temperature of 30 is within the inclusive interval 25 to 30.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=temp%20%3D%2030%0Aprint(25%20%3C%20temp%20%3C%2030)
:width: 100%
:title: Modify — Comparison operations
:::

:::{admonition} Hint
:class: dropdown
Include equality at both ends.
:::

:::{admonition} Solution / self-check
:class: dropdown
25 <= temp <= 30 produces True.
:::

## Related topics

- [Boolean values](../../representation/values-and-data-types/boolean-values.md)
- [Conditional statements](../control-flow/conditional-statements.md)
