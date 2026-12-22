# Filtering

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Conditional statements](../../operations/control-flow/conditional-statements.md), [Lists](../../representation/collections/lists.md).

## Overview

Filtering selects elements of a collection that satisfy a criterion. It typically retains the selected elements rather than changing their values.

## Motivation

Survey records may need to be restricted to a particular study area or measurements selected by a threshold before further analysis.

## Concept

Define a predicate: a condition evaluated for each element. Start with an empty result collection, iterate through the input, and append each matching element. A filter normally preserves the relative order and duplicates of matching list items. The number of results may range from zero to the original length. If the elements are mutable objects, adding them to the new list still shares those objects unless copies are made. Filtering is distinct from transformation, which computes a new value for an item.

## Implementation

```python
rainfall = [0, 5, 12, 0, 20]
wet_days = []
for value in rainfall:
    if value > 0:
        wet_days.append(value)
print(wet_days)
print(rainfall)
```

Expected output:

```text
[5, 12, 20]
[0, 5, 12, 0, 20]
```

## Examples

| Value | value > 0 | Action |
|---:|---|---|
| 0 | False | Skip |
| 5 | True | Keep |
| 12 | True | Keep |
| 0 | False | Skip |
| 20 | True | Keep |

The result contains three observed nonzero values, and input order is unchanged. If the task requires a count of wet days rather than their values, use the counting pattern.

## Common mistakes

Do not remove items from a list while iterating over it unless you account for changing positions. Distinguish a strict threshold from an inclusive one and do not silently discard a valid zero if the contract includes it.

## Practice

### Modify — Apply the concept

Keep values of at least 12, including the boundary, in a new list.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=rainfall%20%3D%20%5B0%2C%205%2C%2012%2C%200%2C%2020%5D%0Aresult%20%3D%20%5B%5D%0Afor%20value%20in%20rainfall%3A%0A%20%20%20%20if%20value%20%3E%200%3A%0A%20%20%20%20%20%20%20%20result.append(value)%0Aprint(result)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Use >= rather than >.
:::

:::{admonition} Solution / self-check
:class: dropdown
[12, 20].
:::

### Predict — Count matches

Predict the number of values at least 5 in [5, 2, 8, 5]. Why should duplicates remain?

:::{admonition} Hint
:class: dropdown
Examine each observation, not just distinct values.
:::

:::{admonition} Solution / self-check
:class: dropdown
Three values: [5, 8, 5]. Duplicate observations still meet the criterion.
:::

### Create — Select records

Collect the IDs of sites whose measured temperature is above 30.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=records%20%3D%20%5B%7B%22id%22%3A%22A%22%2C%20%22temp%22%3A29%7D%2C%20%7B%22id%22%3A%22B%22%2C%20%22temp%22%3A31%7D%2C%20%7B%22id%22%3A%22C%22%2C%20%22temp%22%3A30%7D%5D%0Aresult%20%3D%20%5B%5D%0A%23%20Filter%20the%20records%0Aprint(result)
:width: 100%
:title: Create — Select records
:::

:::{admonition} Hint
:class: dropdown
Compare each record's temp, then append its id.
:::

:::{admonition} Solution / self-check
:class: dropdown
['B'].
:::

## Related topics

- [Transformation](transformation.md)
- [Counting](counting.md)
- [Collection manipulation](../../operations/data-manipulation/collection-manipulation.md)
