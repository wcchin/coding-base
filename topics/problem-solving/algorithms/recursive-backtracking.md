# Recursive backtracking

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Recursive functions](../../operations/recursion/recursive-functions.md), [Structural recursion](../../operations/recursion/structural-recursion.md), [Problem decomposition](../problem-formulation/problem-decomposition.md)

## Overview

Backtracking explores alternatives by extending a partial solution and returning to an earlier choice when an alternative is exhausted or cannot succeed.

## Motivation

Some problems require finding a combination of choices satisfying constraints. Backtracking offers a systematic way to explore possibilities without committing permanently to the first choice.

## Concept

Represent the current partial solution. At each step, decide whether it is complete, generate feasible next choices, and recursively explore each. When using mutable shared state, undo changes before trying the next choice. Alternatively, pass a new state into each recursive call.

## Implementation

```python
def routes(remaining, chosen):
    if not remaining:
        return [chosen]
    result = []
    for i, place in enumerate(remaining):
        rest = remaining[:i] + remaining[i + 1:]
        result.extend(routes(rest, chosen + [place]))
    return result

print(routes(["A", "B"], []))
# [['A', 'B'], ['B', 'A']]
```

## Examples

The function enumerates visit orders of distinct locations. First it chooses A, then B; after that branch returns, it explores B then A. Each call receives a new list, so no explicit undo is necessary. If certain consecutive visits are not allowed, a feasibility check could skip those branches before making recursive calls.

## Common mistakes

Do not forget the base case or reuse mutated state across branches without undoing the changes. Enumeration may grow factorially as locations increase; this example is for very small inputs, not a practical routing optimiser. Skipping a branch is only valid if no acceptable solution can be found within it.

## Practice

- Predict: how many visit orders are returned for three distinct locations?
- Modify: require A to appear before B and reject incompatible partial orders.
- Create: enumerate all combinations of one item from each of three small categories. Test an empty category and an empty collection of categories.

:::{admonition} Hint
:class: dropdown
For three distinct locations, each first choice has two possible second choices and one final choice. For constrained orders, do not choose B while A is still unchosen. For selecting one item per category, progress to the next category after each choice.
:::

:::{admonition} Solution / self-check
:class: dropdown
Three distinct locations have six visit orders. With A required before B, skip a candidate B while A is still in remaining; for A, B, C the valid orders are A-B-C, A-C-B and C-A-B. To enumerate combinations, use the number of categories processed as the recursive index. Return one empty combination when all categories have been processed; if a category contains no items, that branch produces no combinations. This distinguishes an empty collection of categories (one empty combination) from a collection containing an empty category (no combinations).
:::

## Related topics

[Structural recursion](../../operations/recursion/structural-recursion.md), [Basic algorithm efficiency](basic-algorithm-efficiency.md), [Preconditions and postconditions](../program-design/preconditions-and-postconditions.md).
