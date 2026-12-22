# Nested control structures

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Conditional statements](conditional-statements.md), [For loops](for-loops.md)

## Overview

A control structure can appear inside another, allowing decisions within repetition or repeated work for each item in another loop.

## Motivation

A grid of locations can be traversed by row and column, and selected cells can be processed differently.

## Concept

Indentation determines which block belongs to which control structure. An inner loop runs through its iterations for each outer-loop iteration, unless interrupted by control flow. For independent fixed ranges of m and n iterations, the body runs m*n times. If an inner loop depends on outer state, count its actual iterations.

## Implementation

```python
for row in range(2):
    for col in range(3):
        if row == col:
            print(row, col)
```

Expected output:

```text
0 0
1 1
```

## Examples

The outer row takes 0 and 1; the inner column takes 0, 1 and 2 each time. Six pairs are visited; only two satisfy row == col. A printed output count need not equal the number of visits.

## Common mistakes

Do not put a statement inside the inner loop if it should execute only once per row. Check indentation and trace a tiny grid.

## Practice

### Modify — Apply the concept

Print all positions with even column indices in a 2-row, 4-column grid.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20row%20in%20range(2)%3A%0A%20%20%20%20for%20col%20in%20range(4)%3A%0A%20%20%20%20%20%20%20%20%23%20Write%20a%20condition%0A%20%20%20%20%20%20%20%20pass
:width: 100%
:title: Modify — Nested control structures
:::

:::{admonition} Hint
:class: dropdown
Use col % 2 == 0.
:::

:::{admonition} Solution / self-check
:class: dropdown
0 0, 0 2, 1 0, 1 2 on separate lines.
:::

## Related topics

- [For loops](for-loops.md)
- [Break and continue](break-and-continue.md)
- [Matrices and multidimensional collections](../../representation/collections/matrices.md)
