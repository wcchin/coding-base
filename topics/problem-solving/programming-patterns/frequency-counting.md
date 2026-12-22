# Frequency counting

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Dictionaries](../../representation/collections/dictionaries.md), [For loops](../../operations/control-flow/for-loops.md), [Counting](counting.md).

## Overview

Frequency counting calculates the number of occurrences of each distinct value or category in a collection.

## Motivation

Repeated observations of amenity types, survey choices or text tokens can be summarised by a frequency table.

## Concept

Use a dictionary mapping categories to counts. Initially it is empty. For each observation, retrieve the current count (defaulting to zero for a missing key), increment it by one and store the result. A correct invariant is that every count describes occurrences in the processed prefix. Counts sum to the number of processed observations when each observation has exactly one category. Category equality and normalisation are part of the specification; do not silently merge labels.

## Implementation

```python
places = ["park", "clinic", "park", "library", "park"]
counts = {}
for place in places:
    counts[place] = counts.get(place, 0) + 1
print(counts)
print(sum(counts.values()))
```

Expected output:

```text
{'park': 3, 'clinic': 1, 'library': 1}
5
```

## Examples

| Category | Frequency |
|---|---:|
| park | 3 |
| clinic | 1 |
| library | 1 |

The dictionary contains a single key for each distinct category, but counts retain duplicate observations. The standard-library `collections.Counter` offers a concise implementation for many applications; implement the loop when practising the pattern.

## Common mistakes

Using a set alone discards frequencies. Initialising the count to zero inside every iteration resets previous observations. Count values are frequencies, not automatically percentages.

## Practice

### Modify — Apply the concept

Count the letters in 'banana' and print the dictionary.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=text%20%3D%20%22banana%22%0Acounts%20%3D%20%7B%7D%0A%23%20Count%20each%20character%0Aprint(counts)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Characters are the dictionary keys. Use get with a default of zero.
:::

:::{admonition} Solution / self-check
:class: dropdown
{'b': 1, 'a': 3, 'n': 2}.
:::

### Predict — Empty input

What should the frequency dictionary contain for an empty list?

:::{admonition} Hint
:class: dropdown
The loop processes no observations.
:::

:::{admonition} Solution / self-check
:class: dropdown
An empty dictionary; the sum of counts is zero.
:::

## Related topics

- [Grouping](grouping.md)
- [Charts and plots](../../representation/visual-representation/charts-and-plots.md)
- [Dictionaries](../../representation/collections/dictionaries.md)
