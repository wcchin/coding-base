# Indexing

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../../representation/values-and-data-types/strings.md). The list and loop examples are optional extensions for readers familiar with [Lists](../../representation/collections/lists.md) and [For loops](../control-flow/for-loops.md).

## Overview

Indexing retrieves an individual item by position from a sequence. Python uses zero-based indexing, so the first item has index zero.

## Motivation

Indexing allows a program to locate, inspect or update specific observations, such as a daily temperature in a list.

## Concept

For a sequence of length n, non-negative indices run from 0 to n - 1. Negative indices count backwards from the end: -1 is the last item, and -n is the first. An empty sequence has no valid index. Python raises IndexError for an out-of-range access to a list or string.

## Implementation

Start with a string:

```python
code = "SG2027"
print(code[0])  # S
print(code[-1])  # 7
```

| Position | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Character | S | G | 2 | 0 | 2 | 7 |

For a fixed-width identifier, position describes the meaning of a character. For `code = "p052"`, `code[0]` retrieves the pickup-zone letter and `code[3]` retrieves the package-count character. Both results are strings. Use `int(code[3])` only when the character represents a quantity; use [slicing](slicing.md) to extract both shelf digits at once.

### Optional extension: list indexing and assignment

```python
temperatures = [28, 31, 30]
print(temperatures[0])   # 28
print(temperatures[-1])  # 30
temperatures[1] = 29
print(temperatures)     # [28, 29, 30]
```

Lists support indexed assignment; strings do not because they are immutable.

## Examples

The following optional example uses a loop and selection. Suppose offsets represent locations on a line. To examine the preceding reading only when it exists, make the boundary condition explicit:

```python
levels = [10, 12, 16]
for i in range(len(levels)):
    if i > 0:
        print(levels[i] - levels[i - 1])
# 2
# 4
```

At i = 0, using i - 1 would access the last item, which is valid Python but incorrect for this task. A check such as `0 <= index < len(levels)` enforces a deliberately non-negative index contract.

## Common mistakes

The length is not a valid non-negative index. Negative indices may conceal an off-by-one error. For nested lists, check the chosen row and the length of that particular row rather than assuming every row has the same length.

## Practice

### Predict — String boundaries

Predict the first and last characters and explain what would happen at position 6.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22SG2027%22%0Aprint%28code%5B0%5D%29%0Aprint%28code%5B-1%5D%29
:width: 100%
:title: Predict — String boundaries
:::

:::{admonition} Hint
:class: dropdown
The first position is zero; -1 accesses the final item.
:::

:::{admonition} Solution / self-check
:class: dropdown
S and 7; index 6 raises IndexError because the last non-negative index is 5.
:::

### Optional extension practice

- Predict: which elements are returned by indices 0, -1 and -3 for a three-item list? What about 3?
- Modify: calculate consecutive differences using a loop starting at index 1.
- Create: write a function that returns the neighbours of a valid non-negative position in a list, excluding nonexistent neighbours. Test a single-element list and both ends of a longer one.

## Related topics

[Slicing](slicing.md), [Edge cases](../../problem-solving/testing-and-debugging/edge-cases.md), [Preconditions and postconditions](../../problem-solving/program-design/preconditions-and-postconditions.md).
