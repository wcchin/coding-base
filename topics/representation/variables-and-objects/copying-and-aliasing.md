# Copying and aliasing

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Mutability and immutability](mutability-and-immutability.md), [Lists](../collections/lists.md).

## Overview

Aliasing occurs when multiple names or collection entries refer to the same object. A copy creates a distinct object, but a shallow copy may still refer to shared nested objects.

## Motivation

An independent copy is needed when editing a working version of data without changing the original.

## Concept

Assignment binds another name to the same object. For lists, `list(original)`, `original[:]` and `original.copy()` create a shallow copy. The outer container is new but its elements are not recursively copied. For ordinary nested collections, `copy.deepcopy` recursively copies contained objects according to its copying rules, preserving relationships within the copied structure. It is not always necessary; use copying only where independence is required.

## Implementation

```python
original = [[1, 2], [3, 4]]
alias = original
shallow = original.copy()
shallow[0].append(9)
print(original, alias, shallow)
print(original is alias, original is shallow)
print(original[0] is shallow[0])
```

Expected output:

```text
[[1, 2, 9], [3, 4]] [[1, 2, 9], [3, 4]] [[1, 2, 9], [3, 4]]
True False
True
```

## Examples

A shallow copy has independent outer positions but shares each inner list. To independently change a nested list, use `import copy` followed by `independent = copy.deepcopy(original)` or rebuild the rows where appropriate. For a flat list of numbers, a shallow copy is often sufficient.

## Common mistakes

Repeating a nested list with `[[0] * 3] * 2` aliases the same row twice. Construct independent rows explicitly. Copying large or complex objects without considering requirements can waste memory.

## Practice

### Modify — Apply the concept

Change the code to copy each row independently, then append 9 to the first row of the copy without altering the original.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=original%20%3D%20%5B%5B1%2C%202%5D%2C%20%5B3%2C%204%5D%5D%0Aworking%20%3D%20original.copy()%0Aworking%5B0%5D.append(9)%0Aprint(original%2C%20working)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Use a loop to append a copy of each row to a new outer list.
:::

:::{admonition} Solution / self-check
:class: dropdown
`working = [row.copy() for row in original]` (or equivalent loop). The original remains [[1, 2], [3, 4]], the copy becomes [[1, 2, 9], [3, 4]].
:::

## Related topics

- [Nested collections](../collections/nested-collections.md)
- [Parameters and arguments](../../operations/functions/parameters-and-arguments.md)
- [Matrices and multidimensional collections](../collections/matrices.md)
