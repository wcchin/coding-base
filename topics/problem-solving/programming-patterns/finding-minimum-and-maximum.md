# Finding minimum and maximum

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](../../representation/collections/lists.md), [For loops](../../operations/control-flow/for-loops.md), [Comparison operations](../../operations/expressions-and-statements/comparison-operations.md).

## Overview

Finding an extremum determines the smallest or largest value in a collection under a specified ordering. A scan can compute it without sorting.

## Motivation

To report the hottest measured location or the shortest observed journey, we only need the extreme rather than a complete ranking.

## Concept

For a non-empty sequence, initialize the current best value to its first element. Inspect the rest one at a time; replace the best only when the new value is better according to the comparison. After each step, the running best is the extremum of the processed prefix. For an empty sequence no ordinary minimum or maximum exists: specify whether to raise an error or return a separate sentinel. To retain its index, track the best index and compare values at those positions. Ties can return the first occurrence when using a strict comparison.

## Implementation

```python
def maximum(values):
    if not values:
        raise ValueError("Expected non-empty values")
    best = values[0]
    for i in range(1, len(values)):
        if values[i] > best:
            best = values[i]
    return best

print(maximum([-8, -3, -6]))
```

Expected output:

```text
-3
```

## Examples

| Processed values | Current maximum |
|---|---:|
| [-8] | -8 |
| [-8,-3] | -3 |
| [-8,-3,-6] | -3 |

The initialization uses an actual value, so negative data work correctly. Python's built-in min and max already handle extrema for most practical tasks; implement the algorithm when learning the underlying reasoning.

## Common mistakes

Initializing a maximum to 0 fails for all-negative inputs. Starting at the first item requires a non-empty input check.

## Practice

### Modify — Apply the concept

Adapt the algorithm to find the minimum of [7, 2, 9, 2].

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B7%2C%202%2C%209%2C%202%5D%0Abest%20%3D%20values%5B0%5D%0Afor%20value%20in%20values%5B1%3A%5D%3A%0A%20%20%20%20if%20value%20%3E%20best%3A%0A%20%20%20%20%20%20%20%20best%20%3D%20value%0Aprint(best)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Reverse the comparison.
:::

:::{admonition} Solution / self-check
:class: dropdown
2.
:::

## Related topics

- [Basic sorting](../algorithms/basic-sorting.md)
- [Loop invariants](../algorithms/loop-invariants.md)
