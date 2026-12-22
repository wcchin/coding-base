# Basic sorting

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](../../representation/collections/lists.md), [Nested control structures](../../operations/control-flow/nested-control-structures.md), [Finding minimum and maximum](../programming-patterns/finding-minimum-and-maximum.md).

## Overview

Sorting rearranges values into a specified order. Selection sort is a straightforward comparison-based algorithm that illustrates how a sorted prefix grows.

## Motivation

Sorting supports ranking, grouping and subsequent binary searches. Implementing a simple algorithm reveals the logic that built-in sorting hides.

## Concept

To sort a list in ascending order using selection sort, treat positions before i as the sorted prefix. Find the smallest value in the remaining suffix starting at i, then swap it into position i. Repeat for positions 0 through n-2. At the start of each pass, the prefix is in sorted order and its values are no greater than those still in the suffix. A swap preserves the input multiset. On termination the full list is sorted. Standard selection sort performs n(n-1)/2 comparisons, O(n²), and mutates the input; it is generally not stable.

## Implementation

```python
def selection_sort(values):
    for i in range(len(values) - 1):
        smallest = i
        for j in range(i + 1, len(values)):
            if values[j] < values[smallest]:
                smallest = j
        values[i], values[smallest] = values[smallest], values[i]
    return values

print(selection_sort([6, 2, 5, 1]))
print(selection_sort([]))
print(selection_sort([3, 1, 3]))
```

Expected output:

```text
[1, 2, 5, 6]
[]
[1, 3, 3]
```

## Examples

| Pass | List after swap | Sorted prefix |
|---|---|---|
| Start | [6, 2, 5, 1] | empty |
| 0 | [1, 2, 5, 6] | [1] |
| 1 | [1, 2, 5, 6] | [1, 2] |
| 2 | [1, 2, 5, 6] | [1, 2, 5] |

The remaining final element must already be in the correct place. Python's `sorted(values)` produces a new sorted list and `values.sort()` sorts in place and returns None; use these in applications unless an exercise requires implementing the algorithm. Built-in Python sorting is stable, unlike standard selection sort.

## Common mistakes

Do not swap immediately whenever a smaller element is encountered if the aim is standard selection sort: find the minimum first, then swap once. Beware of the mutation contract; an alias observes the reordered list.

## Practice

### Modify — Apply the concept

Change the comparison to sort [6,2,5,1] in descending order.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20selection_sort(values)%3A%0A%20%20%20%20for%20i%20in%20range(len(values)%20-%201)%3A%0A%20%20%20%20%20%20%20%20smallest%20%3D%20i%0A%20%20%20%20%20%20%20%20for%20j%20in%20range(i%20%2B%201%2C%20len(values))%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20if%20values%5Bj%5D%20%3C%20values%5Bsmallest%5D%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20smallest%20%3D%20j%0A%20%20%20%20%20%20%20%20values%5Bi%5D%2C%20values%5Bsmallest%5D%20%3D%20values%5Bsmallest%5D%2C%20values%5Bi%5D%0A%20%20%20%20return%20values%0Aprint(selection_sort(%5B6%2C%202%2C%205%2C%201%5D))
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Select the largest remaining value rather than the smallest. Rename the working index for clarity.
:::

:::{admonition} Solution / self-check
:class: dropdown
[6, 5, 2, 1].
:::

### Predict — Trace a pass

On [4, 3, 2, 1], which value is selected in the first pass? What is the array afterwards?

:::{admonition} Hint
:class: dropdown
Record the index of the minimum before performing the swap.
:::

:::{admonition} Solution / self-check
:class: dropdown
1 is selected at index 3; the result is [1, 3, 2, 4].
:::

### Create — Preserve the original

Define a function that returns a selection-sorted copy without changing the original input.

:::{admonition} Hint
:class: dropdown
Make a shallow copy before sorting; use a list of numbers for these tests.
:::

:::{admonition} Solution / self-check
:class: dropdown
With [3, 1, 2], return [1, 2, 3] while the original remains [3, 1, 2].
:::

## Related topics

- [Binary search](binary-search.md)
- [Loop invariants](loop-invariants.md)
- [Basic algorithm efficiency](basic-algorithm-efficiency.md)
