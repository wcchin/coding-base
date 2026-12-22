# Binary search

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Linear search](linear-search.md), [Indexing](../../operations/data-manipulation/indexing.md), [While loops](../../operations/control-flow/while-loops.md).

## Overview

Binary search locates an item in an ascending sorted sequence by repeatedly eliminating the half that cannot contain the target.

## Motivation

In a long sorted sequence of numerical station identifiers, examining every item may be unnecessary. Sorted order is the precondition that makes elimination safe.

## Concept

Maintain an inclusive candidate interval `[lo, hi]`, initially from 0 to n-1. Compute the midpoint with integer floor division. If the midpoint value equals the target, return its index. If smaller, set lo to mid+1; if larger, set hi to mid-1. The invariant is that if the target exists and has not yet been found, at least one match remains within the candidate interval. When lo exceeds hi the interval is empty. Each unsuccessful step shrinks the interval; at most logarithmically many comparisons are needed for random-access sequences. This version may return any matching index when duplicates exist.

## Implementation

```python
def binary_search(values, target):
    lo = 0
    hi = len(values) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 4, 7, 9, 13, 16, 20], 13))
print(binary_search([2, 4, 7], 5))
print(binary_search([], 5))
```

Expected output:

```text
4
-1
-1
```

## Examples

| Step | lo | hi | mid | values[mid] | Decision for 13 |
|---:|---:|---:|---:|---:|---|
| 1 | 0 | 6 | 3 | 9 | Keep 4–6 |
| 2 | 4 | 6 | 5 | 16 | Keep 4–4 |
| 3 | 4 | 4 | 4 | 13 | Return 4 |

Each failed comparison excludes the inspected midpoint as well as the impossible half. Sorting first only to perform one search may cost more than linear search; binary search is particularly useful when sorted data already exist or repeated queries justify sorting.

![Binary search for 13: candidate indices narrow from 0–6, to 4–6, to 4–4. The midpoints are 9, 16 and 13, with values outside the candidate interval marked eliminated.](../../../assets/diagrams/binary-search-interval.svg)

## Common mistakes

Do not apply binary search to unsorted values. Avoid updating lo to mid or hi to mid without excluding an inspected nonmatch; this can prevent progress. Do not assume the algorithm returns the first duplicate.

## Practice

### Predict — Apply the concept

Trace the candidate interval for target 5 in [2,4,7]. What happens on the last failed comparison?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20search(values%2C%20target)%3A%0A%20%20%20%20lo%2C%20hi%20%3D%200%2C%20len(values)%20-%201%0A%20%20%20%20while%20lo%20%3C%3D%20hi%3A%0A%20%20%20%20%20%20%20%20mid%20%3D%20(lo%20%2B%20hi)%20%2F%2F%202%0A%20%20%20%20%20%20%20%20if%20values%5Bmid%5D%20%3D%3D%20target%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20return%20mid%0A%20%20%20%20%20%20%20%20if%20values%5Bmid%5D%20%3C%20target%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20lo%20%3D%20mid%20%2B%201%0A%20%20%20%20%20%20%20%20else%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20hi%20%3D%20mid%20-%201%0A%20%20%20%20return%20-1%0Aprint(search(%5B2%2C%204%2C%207%5D%2C%205))
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
After comparing 4, only 7 remains. Compare again.
:::

:::{admonition} Solution / self-check
:class: dropdown
The interval becomes empty (lo=2, hi=1), so -1 is returned.
:::

### Modify — Test boundaries

Use the implementation above to test targets at both boundaries (2 and 20), an absent target (10), and empty input.

:::{admonition} Hint
:class: dropdown
Remember the inclusive interval limits.
:::

:::{admonition} Solution / self-check
:class: dropdown
The returned indices are 0 and 6; the absent and empty cases return -1.
:::

### Create — Find the leftmost occurrence

As an extension, adjust the search to return the first matching index in an ascending sorted list with duplicates.

:::{admonition} Hint
:class: dropdown
When a match is found, remember its index and keep searching its left half.
:::

:::{admonition} Solution / self-check
:class: dropdown
For [1, 2, 2, 2, 3] and 2, return 1. Initialize result=-1; on equality remember mid and set hi=mid-1; return result after the interval empties.
:::

## Related topics

- [Linear search](linear-search.md)
- [Basic sorting](basic-sorting.md)
- [Basic algorithm efficiency](basic-algorithm-efficiency.md)
