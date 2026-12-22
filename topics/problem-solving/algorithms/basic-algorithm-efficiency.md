# Basic algorithm efficiency

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Algorithms](../../foundations/computational-thinking/algorithms.md), [For loops](../../operations/control-flow/for-loops.md), [Linear search](linear-search.md).

## Overview

Algorithm efficiency considers how the computational work or storage of a solution grows with input size. It helps distinguish strategies that behave similarly on small examples but differently at scale.

## Motivation

A linear scan is often suitable for a single small dataset, whereas binary search can make repeated queries on a large sorted array much cheaper.

## Concept

Choose an input size n and an operation to count, such as comparisons. Big-O notation gives an asymptotic upper bound: constant O(1), logarithmic O(log n), linear O(n), quadratic O(n²) and others. When describing worst-case growth, count the maximum work over valid inputs of size n. Constants, hardware, implementation, and input distribution influence real elapsed time. Space complexity considers storage beyond inputs as required. Binary search on a random-access sorted sequence halves the candidate interval, while selection sort compares every remaining pair of positions across its passes.

## Implementation

```python
for n in [8, 16, 32, 64]:
    linear = n
    binary_bound = n.bit_length()
    selection = n * (n - 1) // 2
    print(n, linear, binary_bound, selection)
```

Expected output:

```text
8 8 4 28
16 16 5 120
32 32 6 496
64 64 7 2016
```

## Examples

| n | Linear worst-case checks | Binary worst-case checks (inclusive interval) | Selection-sort comparisons |
|---:|---:|---:|---:|
| 8 | 8 | 4 | 28 |
| 16 | 16 | 5 | 120 |
| 32 | 32 | 6 | 496 |
| 64 | 64 | 7 | 2016 |

The counts assume constant-time comparisons and index access. For positive n, bit_length gives floor(log₂ n)+1. Doubling n doubles linear checks, adds roughly one binary check, and roughly quadruples selection-sort comparisons. These counts describe the algorithms' growth, not a timing benchmark.

## Common mistakes

Big-O is not elapsed time in seconds and does not guarantee a faster algorithm for every small input. Do not ignore sorting cost before binary search or memory used by additional copies.

## Practice

### Predict — Apply the concept

What are the worst-case linear-search comparison count, binary bound and selection-sort comparisons for n=128?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=n%20%3D%20128%0Aprint(n%2C%20n.bit_length()%2C%20n%20*%20(n%20-%201)%20%2F%2F%202)
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Apply the same counting rules to the larger input.
:::

:::{admonition} Solution / self-check
:class: dropdown
128, 8, 8128.
:::

## Related topics

- [Binary search](binary-search.md)
- [Basic sorting](basic-sorting.md)
- [Loop invariants](loop-invariants.md)
