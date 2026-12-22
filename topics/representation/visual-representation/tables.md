# Tables

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Structured records](../persistent-data/structured-records.md).

## Overview

A table organises data into rows and columns. A row represents an observation or entity, and each column describes an attribute with a defined meaning.

## Motivation

Tabular representation makes it easier to compare measurements and aggregate across records.

## Concept

Define the observation unit, column schema, units, identifiers and missing-data policy. A list of dictionaries is one introductory Python representation; a list of row tuples is another. A row index indicates position, not necessarily a stable identifier. Sorting may change row order, while an explicit ID remains attached to its record. Select a data representation appropriate to the operations needed.

## Implementation

```python
rows = [{"site": "A", "area": 4}, {"site": "B", "area": 7}]
total = 0
for row in rows:
    total += row["area"]
print(total)
```

Expected output:

```text
11
```

## Examples

| Site | Area (m²) |
|---|---:|
| A | 4 |
| B | 7 |
| **Total** | **11** |

The aggregation assumes one row per site and consistent units. A repeated site might mean multiple observations or duplicate data; the interpretation depends on the observation unit.

## Common mistakes

Do not sum identifiers, mix incompatible units, or treat a missing value as zero unless that policy has been specified.

## Practice

### Create — Apply the concept

Given two sites with populations 80 and 120, construct a table representation and calculate their total population.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Make%20two%20records%20containing%20site%20and%20population%0A%23%20Print%20the%20total
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Loop through the rows and accumulate the population field.
:::

:::{admonition} Solution / self-check
:class: dropdown
200, assuming the populations are disjoint.
:::

## Related topics

- [CSV files](../persistent-data/csv-files.md)
- [Matrices and multidimensional collections](../collections/matrices.md)
- [Multiple representations](../multiple-representations.md)
