# Multiple representations

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Lists](collections/lists.md) and [Dictionaries](collections/dictionaries.md).

## Overview

The same information can be represented using different data structures, each with different trade-offs.

## Motivation

Choose a representation according to the operations and constraints of the problem, rather than according to habit.

## Concept

A list of pairs preserves order and can retain duplicate keys. A dictionary offers direct key-based access and stores one value per key. Multiple representations of the same dataset may preserve different properties; conversions must preserve what matters.

## Implementation

```python
records = [('A', 12), ('B', 18)]
by_name = dict(records)
print(by_name['B'])
```

## Examples

For station observations, a list of records suits sequential reporting; a dictionary keyed by station ID suits lookup if IDs are unique. If duplicate IDs are meaningful, group observations in lists rather than overwriting them.

## Common mistakes

Converting a list of pairs with repeated keys to a dictionary discards earlier values for those keys. Do not assume all conversions are lossless.

## Practice

Predict the lookup output. Modify the example to include a duplicate name and inspect the result. Create a representation that preserves several observations per station.

:::{admonition} Hint
:class: dropdown
Check whether dictionary keys are unique, and think about which collection can retain several values for the same key.
:::

:::{admonition} Solution / self-check
:class: dropdown
Self-check: 18; the last value for a duplicate key remains; map station IDs to lists of observations.
:::

## Related topics

[Lists](collections/lists.md), [Dictionaries](collections/dictionaries.md), [Structured records](persistent-data/structured-records.md), [Abstract data types](collections/abstract-data-types.md).
