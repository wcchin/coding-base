# Dictionaries

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../variables-and-objects/variables.md), [Lists](lists.md).

## Overview

A dictionary maps unique keys to associated values, offering access by meaning rather than numeric position.

## Motivation

A table of station codes and temperatures is easier to query when the station code serves as a key.

## Concept

A dictionary literal uses braces with key:value pairs. Keys must be hashable; strings, integers and tuples of hashable components are common. Values may be arbitrary objects. `d[key]` retrieves a value and raises KeyError for a missing key. `d.get(key, default)` provides a fallback. Assigning an existing key changes its value; assigning a new key adds an entry. `in` checks keys, and iteration preserves insertion order in Python 3.7 and later; it does not automatically sort them.

## Implementation

```python
temps = {"A": 29, "B": 31}
temps["A"] = 30
temps["C"] = 28
print(temps["A"])
print("D" in temps)
print(temps.get("D", "missing"))
print(list(temps))
```

Expected output:

```text
30
False
missing
['A', 'B', 'C']
```

## Examples

For a frequency table, start with an empty dictionary and increment `counts[label] = counts.get(label, 0) + 1` for each observation. Each unique label becomes a key, and the associated value counts occurrences.

## Common mistakes

Do not confuse `d[0]` with the first position; it means key 0. A missing key and a legitimate value of None may need distinct handling.

## Practice

### Modify — Apply the concept

Add a reading for D, then print the reading for D and the number of distinct stations.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=temps%20%3D%20%7B%22A%22%3A%2029%2C%20%22B%22%3A%2031%7D%0A%23%20Add%20D%20with%20value%2027%0A%23%20Print%20D%20and%20len(temps)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Assign to the new key and use len.
:::

:::{admonition} Solution / self-check
:class: dropdown
27 and 3.
:::

## Related topics

- [Sets](sets.md)
- [Structured records](../persistent-data/structured-records.md)
- [Frequency counting](../../problem-solving/programming-patterns/frequency-counting.md)
