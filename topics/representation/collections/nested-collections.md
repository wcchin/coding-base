# Nested collections

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](lists.md), [Dictionaries](dictionaries.md), [Indexing](../../operations/data-manipulation/indexing.md).

## Overview

Nested collections contain other collections as elements or values. They represent grouped and hierarchical information.

## Motivation

A grid of measurements, grouped survey responses, or records with multiple observations needs more than one level of structure.

## Concept

Access nested objects by applying one indexing or key lookup at a time. A list of lists may represent rows; a dictionary of lists may group values by category. The outer collection's length counts its immediate elements, not all inner items. Plan iteration based on the intended level: traverse rows and then cells, or process one group at a time. Nested collections may be ragged, meaning their inner lengths differ.

## Implementation

```python
readings = [[12, 15], [18], [20, 21, 23]]
print(readings[2][1])
print(len(readings))
for row in readings:
    print(sum(row))
```

Expected output:

```text
21
3
27
18
64
```

## Examples

| Outer index | Inner list | Length |
|---:|---|---:|
| 0 | [12,15] | 2 |
| 1 | [18] | 1 |
| 2 | [20,21,23] | 3 |

`readings[2][1]` selects the third group then its second item. `readings[1][1]` would be invalid. Rectangular matrices impose an additional equal-row-length contract.

## Common mistakes

Do not assume each row has the same length or mistake `len(readings)` for the total number of observations. Avoid shared inner lists when independent rows are required.

## Practice

### Modify — Apply the concept

Count the total number of values, not the number of groups.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=readings%20%3D%20%5B%5B12%2C%2015%5D%2C%20%5B18%5D%2C%20%5B20%2C%2021%2C%2023%5D%5D%0Acount%20%3D%200%0A%23%20Accumulate%20row%20lengths%0Aprint(count)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Add len(row) for every row.
:::

:::{admonition} Solution / self-check
:class: dropdown
6.
:::

## Related topics

- [Matrices and multidimensional collections](matrices.md)
- [Copying and aliasing](../variables-and-objects/copying-and-aliasing.md)
- [Structured records](../persistent-data/structured-records.md)
