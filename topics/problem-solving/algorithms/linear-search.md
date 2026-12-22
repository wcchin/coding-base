# Linear search

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](../../representation/collections/lists.md), [For loops](../../operations/control-flow/for-loops.md), [Conditional statements](../../operations/control-flow/conditional-statements.md).

## Overview

Linear search checks elements one by one until a match is found or all candidates have been examined. It works on unsorted sequences.

## Motivation

Use linear search when locating a particular station code or observation without assuming any ordering.

## Concept

The contract below returns the index of the first equal element, or -1 if none exists. Iterate from index zero to the final valid position. On finding a match, return immediately; otherwise finish the loop and return the not-found sentinel. At each iteration, no earlier position matched: this is an informal correctness argument. Worst-case comparisons equal the sequence length n, so time is O(n) if each comparison is constant time. Empty input returns -1 without inspecting an item.

## Implementation

```python
def linear_search(values, target):
    for i in range(len(values)):
        if values[i] == target:
            return i
    return -1

print(linear_search([8, 3, 6, 3], 3))
print(linear_search([8, 3, 6, 3], 9))
print(linear_search([], 3))
```

Expected output:

```text
1
-1
-1
```

## Examples

| i | value | target = 3 |
|---:|---:|---|
| 0 | 8 | No match |
| 1 | 3 | Return 1 |
| 2 | 6 | Not inspected |
| 3 | 3 | Not inspected |

Returning 1 gives an index, not the matching value. A different contract could return a list of all matching indices or None when absent. The index -1 must be checked before indexing another list, because Python accepts -1 as the last position.

## Common mistakes

Do not return -1 inside the loop after the first mismatch. Checking `if result:` is misleading because a valid result of 0 is falsey and -1 is truthy.

## Practice

### Predict — Apply the concept

Predict the first returned index, then change the target to a value absent from the sequence.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20search(values%2C%20target)%3A%0A%20%20%20%20for%20i%20in%20range(len(values))%3A%0A%20%20%20%20%20%20%20%20if%20values%5Bi%5D%20%3D%3D%20target%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20return%20i%0A%20%20%20%20return%20-1%0A%0Aprint(search(%5B5%2C%202%2C%205%5D%2C%205))
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Search begins at zero and stops on the first match.
:::

:::{admonition} Solution / self-check
:class: dropdown
0; an absent target returns -1.
:::

### Modify — Find all matches

Adapt the search to return every matching index, including duplicates.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B5%2C%202%2C%205%5D%0Atarget%20%3D%205%0Amatches%20%3D%20%5B%5D%0A%23%20Collect%20indices%0Aprint(matches)
:width: 100%
:title: Modify — Find all matches
:::

:::{admonition} Hint
:class: dropdown
Append an index on a match instead of returning immediately.
:::

:::{admonition} Solution / self-check
:class: dropdown
[0, 2].
:::

### Create — Search records

Given station records represented by dictionaries, find the index of the first record whose id is B. Return -1 if absent.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=records%20%3D%20%5B%7B%22id%22%3A%22A%22%7D%2C%20%7B%22id%22%3A%22B%22%7D%5D%0A%23%20Implement%20and%20test
:width: 100%
:title: Create — Search records
:::

:::{admonition} Hint
:class: dropdown
Compare records[i]["id"] with the target.
:::

:::{admonition} Solution / self-check
:class: dropdown
The first index is 1. Test empty records and a missing ID as well.
:::

## Related topics

- [Binary search](binary-search.md)
- [Loop invariants](loop-invariants.md)
- [Basic algorithm efficiency](basic-algorithm-efficiency.md)
