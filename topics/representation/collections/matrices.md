# Matrices and multidimensional collections

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Nested collections](nested-collections.md) and [For loops](../../operations/control-flow/for-loops.md).

## Overview

A matrix is a rectangular arrangement of values in rows and columns.

## Motivation

Represent grids, tables and raster-like data using a collection of rows.

## Concept

A nested list can represent a matrix. `grid[r][c]` selects column c in row r. Treat rectangular shape as a contract; nested lists in general may have unequal row lengths. Iterate over rows and then their values.

## Implementation

```python
grid = [[1, 2, 3], [4, 5, 6]]
print(grid[1][2])
for row in grid:
    print(sum(row))
```

## Examples

Create an independent 2-by-3 zero grid with `[[0 for c in range(3)] for r in range(2)]`, or build each row separately using nested loops. To compute a column sum, visit the same column in each row.

## Common mistakes

`[[0] * 3] * 2` repeats a reference to the same inner list, so modifying one row can unexpectedly change another. Do not confuse row count with column count.

## Practice

Predict the printed values. Modify the example to calculate the first column sum. Create a nested loop that counts positive cells in a grid.

:::{admonition} Solution / self-check
:class: dropdown
Self-check: 6, 6, 15; first column sum is 5; increment a counter for each value greater than zero.
:::

## Related topics

[Nested collections](nested-collections.md), [Copying and aliasing](../variables-and-objects/copying-and-aliasing.md), [Nested control structures](../../operations/control-flow/nested-control-structures.md).
