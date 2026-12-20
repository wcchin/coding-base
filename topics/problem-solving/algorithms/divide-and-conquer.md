# Divide and conquer

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Recursive functions](../../operations/recursion/recursive-functions.md) and [Problem decomposition](../problem-formulation/problem-decomposition.md).

## Overview

Divide and conquer splits a problem into smaller subproblems, solves them, and combines their results where necessary.

## Motivation

Recognise a useful algorithm design strategy for problems whose smaller instances have the same structure.

## Concept

Define a base case, a division rule, smaller subproblems and a combination rule. Recursion is often used to implement the strategy, but not every recursive algorithm is divide and conquer. Binary search is a related decrease-and-conquer strategy: it pursues only one half.

## Implementation

```python
def total(values):
    if len(values) <= 1:
        return sum(values)
    mid = len(values) // 2
    return total(values[:mid]) + total(values[mid:])

print(total([1, 2, 3, 4]))
```

## Examples

Each recursive call handles a shorter list. Combining the left and right totals produces the overall result. This example illustrates the structure, not an efficient replacement for Python's built-in `sum`; slicing creates additional lists.

## Common mistakes

Failure to reduce the problem or define a base case can cause non-termination. The combination step must correctly use the subproblem results.

## Practice

Predict the result and trace the first split. Modify the function to count items rather than sum them. Explain why binary search need not solve both halves.

:::{admonition} Solution / self-check
:class: dropdown
Self-check: 10; split at index 2; count base case returns `len(values)`; sorted order lets binary search discard the impossible half.
:::

## Related topics

[Recursive functions](../../operations/recursion/recursive-functions.md), [Base and recursive cases](../../operations/recursion/base-and-recursive-cases.md), [Binary search](binary-search.md).
