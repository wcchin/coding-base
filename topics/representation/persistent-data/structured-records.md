# Structured records

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Tuples](../collections/tuples.md), [Dictionaries](../collections/dictionaries.md).

## Overview

A structured record groups fields describing one entity; a collection of records describes multiple entities with a common structure.

## Motivation

A sensor station may have an identifier, location and temperature, which belong together rather than in unrelated lists.

## Concept

Define a schema: field names, types, units, meanings, required fields and assumptions. Python can model fixed-field records using tuples with a documented field order, dictionaries with a shared set of keys, or named records in later study. A dictionary is flexible, so the fixed-field schema must be enforced by the program or data validation. A list of records preserves one grouping per entity.

## Implementation

```python
stations = [
    {"id": "A", "temperature": 29},
    {"id": "B", "temperature": 31},
]
for station in stations:
    print(station["id"], station["temperature"])
```

Expected output:

```text
A 29
B 31
```

## Examples

| id (text) | temperature (°C) |
|---|---:|
| A | 29 |
| B | 31 |

Each dictionary represents one row with two expected fields. A tuple such as `("A", 29)` is compact but requires remembering field positions. For multiple records, validate missing fields and avoid mixing units.

## Common mistakes

A list of dictionaries is not automatically a validated database. A missing temperature key is different from a legitimate zero reading.

## Practice

### Create — Apply the concept

Create two records with id and distance_km, then print only the ids whose distance is greater than 3 km.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=records%20%3D%20%5B%7B%22id%22%3A%20%22A%22%2C%20%22distance_km%22%3A%202%7D%2C%20%7B%22id%22%3A%20%22B%22%2C%20%22distance_km%22%3A%205%7D%5D%0A%23%20Filter%20and%20print
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Loop over records and compare the distance field.
:::

:::{admonition} Solution / self-check
:class: dropdown
B.
:::

## Related topics

- [Nested collections](../collections/nested-collections.md)
- [Tables](../visual-representation/tables.md)
- [CSV files](csv-files.md)
