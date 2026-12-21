# Indexing

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../../representation/values-and-data-types/strings.md), [Lists](../../representation/collections/lists.md)

## Overview

Indexing retrieves an individual item by position from a sequence. Python uses zero-based indexing, so the first item has index zero.

## Motivation

Indexing allows a program to locate, inspect or update specific observations, such as a daily temperature in a list.

## Concept

For a sequence of length n, non-negative indices run from 0 to n - 1. Negative indices count backwards from the end: -1 is the last item, and -n is the first. An empty sequence has no valid index. Python raises IndexError for an out-of-range access to a list or string.

## Implementation

```python
temperatures = [28, 31, 30]
print(temperatures[0])   # 28
print(temperatures[-1])  # 30
temperatures[1] = 29
print(temperatures)     # [28, 29, 30]
```

Lists support indexed assignment; strings do not because they are immutable.

## Examples

Suppose offsets represent locations on a line. To examine the preceding reading only when it exists, make the boundary condition explicit:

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

- Predict: which elements are returned by indices 0, -1 and -3 for a three-item list? What about 3?
- Modify: calculate consecutive differences using a loop starting at index 1.
- Create: write a function that returns the neighbours of a valid non-negative position in a list, excluding nonexistent neighbours. Test a single-element list and both ends of a longer one.

## Related topics

[Slicing](slicing.md), [Edge cases](../../problem-solving/testing-and-debugging/edge-cases.md), [Preconditions and postconditions](../../problem-solving/program-design/preconditions-and-postconditions.md).
