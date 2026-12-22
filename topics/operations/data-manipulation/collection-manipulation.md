# Collection manipulation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](../../representation/collections/lists.md), [Dictionaries](../../representation/collections/dictionaries.md), [Sets](../../representation/collections/sets.md).

## Overview

Collection manipulation adds, removes, updates, transforms or filters items while respecting the collection's semantics.

## Motivation

A collection of observations may need correction, selection or a derived version before analysis.

## Concept

Lists support positional assignment, append, extend, insert, remove and pop; dictionaries map keys and use assignment or pop; sets use add and discard. Some methods mutate in place and return None; others return removed items or new results. Distinguish transforming a collection into another collection from changing the original. When filtering, building a new collection is often safer than removing elements during iteration.

## Implementation

```python
values = [4, 1, 7, 2]
selected = []
for value in values:
    if value >= 4:
        selected.append(value)
values.append(9)
print(selected)
print(values)
```

Expected output:

```text
[4, 7]
[4, 1, 7, 2, 9]
```

## Examples

Filtering into a new list retains the original list, aside from the later explicit append. `remove` deletes the first equal item and raises ValueError if absent; `pop(index)` removes and returns an item. A dict's pop takes a key, not a position.

## Common mistakes

Do not remove items from a list while iterating over that same list unless the strategy explicitly handles shifting indices. Do not assign a list to the result of its append method.

## Practice

### Modify — Apply the concept

Produce a new list containing twice each positive value; do not mutate the input.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B-1%2C%202%2C%200%2C%205%5D%0Aresult%20%3D%20%5B%5D%0A%23%20Build%20the%20result%0Aprint(result%2C%20values)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Check positivity first, then append the transformed value.
:::

:::{admonition} Solution / self-check
:class: dropdown
[4, 10] [-1, 2, 0, 5].
:::

## Related topics

- [Sequence processing](sequence-processing.md)
- [Filtering](../../problem-solving/programming-patterns/filtering.md)
- [Copying and aliasing](../../representation/variables-and-objects/copying-and-aliasing.md)
