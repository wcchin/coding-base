# Grouping

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Dictionaries](../../representation/collections/dictionaries.md), [Lists](../../representation/collections/lists.md), [Structured records](../../representation/persistent-data/structured-records.md).

## Overview

Grouping partitions observations into collections based on a shared key or classification rule.

## Motivation

To compare temperature measurements by site, retain all observations associated with each site rather than just the latest reading.

## Concept

Choose the grouping key and define whether order or duplicates matter. A dictionary mapping keys to lists can collect the records in each group. On encountering a new key, initialise an independent empty list. Append the desired record or value to the appropriate list. Grouping differs from frequency counting because it retains the grouped data rather than just their counts; an aggregation such as a total or mean may then summarise each group.

## Implementation

```python
records = [("A", 29), ("B", 31), ("A", 27)]
by_site = {}
for site, temperature in records:
    if site not in by_site:
        by_site[site] = []
    by_site[site].append(temperature)
print(by_site)
for site, values in by_site.items():
    print(site, sum(values) / len(values))
```

Expected output:

```text
{'A': [29, 27], 'B': [31]}
A 28.0
B 31.0
```

## Examples

| Site | Observations | Mean (°C) |
|---|---|---:|
| A | 29, 27 | 28 |
| B | 31 | 31 |

Repeated site identifiers remain meaningful because each observation is appended. Converting directly to `dict(records)` would lose A's earlier reading. Groups created this way contain at least one observation.

## Common mistakes

Do not use one shared list for all keys. Avoid overwriting the group on each iteration, and decide how to handle missing grouping keys or measurements.

## Practice

### Create — Apply the concept

Group the records [('park', 2), ('clinic', 4), ('park', 5)] and print each group's total.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=records%20%3D%20%5B(%22park%22%2C%202)%2C%20(%22clinic%22%2C%204)%2C%20(%22park%22%2C%205)%5D%0Agroups%20%3D%20%7B%7D%0A%23%20Collect%20then%20aggregate
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Create a separate list per key, then sum each list.
:::

:::{admonition} Solution / self-check
:class: dropdown
park 7; clinic 4.
:::

## Related topics

- [Frequency counting](frequency-counting.md)
- [Multiple representations](../../representation/multiple-representations.md)
- [Structured records](../../representation/persistent-data/structured-records.md)
