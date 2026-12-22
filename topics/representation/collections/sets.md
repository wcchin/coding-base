# Sets

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](lists.md), [Membership](../../operations/data-manipulation/membership.md).

## Overview

A set represents a collection of distinct hashable items without positional indexing.

## Motivation

Removing repeated place categories and checking which categories appear in two districts are natural set operations.

## Concept

Set literals use braces containing comma-separated elements; create an empty set using `set()`, because `{}` is an empty dictionary. Sets support membership, add, discard, union `|`, intersection `&`, difference `-` and symmetric difference `^`. Sets do not promise a stable iteration order; use sorted for deterministic display when elements are comparable. Sets are mutable; frozenset is immutable.

## Implementation

```python
a = {"park", "clinic", "park"}
b = {"clinic", "library"}
print(sorted(a))
print(sorted(a & b))
print(sorted(a | b))
print(sorted(a - b))
```

Expected output:

```text
['clinic', 'park']
['clinic']
['clinic', 'library', 'park']
['park']
```

## Examples

Intersection identifies categories present in both districts; union gives all categories across them; difference identifies those in the first but not the second. These operations do not modify the original sets.

## Common mistakes

Sets discard duplicates and have no integer position; use a list when repeated observations or original sequence order matter.

## Practice

### Predict — Apply the concept

Which categories are exclusive to the second set?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%20%7B%22park%22%2C%20%22clinic%22%7D%0Ab%20%3D%20%7B%22clinic%22%2C%20%22library%22%7D%0Aprint(sorted(b%20-%20a))
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Difference is directional.
:::

:::{admonition} Solution / self-check
:class: dropdown
['library'].
:::

## Related topics

- [Dictionaries](dictionaries.md)
- [Collection manipulation](../../operations/data-manipulation/collection-manipulation.md)
