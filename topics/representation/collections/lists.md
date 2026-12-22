# Lists

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../variables-and-objects/variables.md), [Values and literals](../values-and-data-types/values-and-literals.md)

## Overview

A list is a mutable, ordered collection of objects in Python. It can contain multiple values and its size can change.

## Motivation

A list represents a sequence of trip distances or measurement values without requiring one variable per observation.

## Concept

Create a list using square brackets with comma-separated items. Lists support indexing, slicing, len, membership, iteration and item assignment. append adds an item at the end; it mutates the existing list and returns None. Binding a second name to a list shares the object; to copy its outer structure use list(original) or original[:].

## Implementation

```python
readings = [28, 30, 29]
readings[1] = 31
readings.append(32)
print(readings, len(readings))
```

Expected output:

```text
[28, 31, 29, 32] 4
```

## Examples

| Index | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| After append | 28 | 31 | 29 | 32 |

Indices begin at zero, and a four-item list has last index 3. The list is modified in place.

## Common mistakes

Do not assign readings = readings.append(32): that rebinds readings to None. Negative indexing is legal but can hide off-by-one errors.

## Practice

### Modify — Apply the concept

Start with [5, 8], replace the first item with 6, append 10 and print the final list.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B5%2C%208%5D%0A%23%20Update%20and%20append%0Aprint(values)
:width: 100%
:title: Modify — Lists
:::

:::{admonition} Hint
:class: dropdown
Use values[0] = 6 and values.append(10).
:::

:::{admonition} Solution / self-check
:class: dropdown
[6, 8, 10].
:::

## Related topics

- [Objects and references](../variables-and-objects/objects-and-references.md)
- [Copying and aliasing](../variables-and-objects/copying-and-aliasing.md)
- [For loops](../../operations/control-flow/for-loops.md)
