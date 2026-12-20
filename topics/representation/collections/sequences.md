# Sequences

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Lists](lists.md) and [For loops](../../operations/control-flow/for-loops.md).

## Overview

A sequence is an ordered collection whose elements have positions.

## Motivation

Understand what strings, lists, tuples and ranges have in common, so that one traversal strategy can work with several kinds of data.

## Concept

Python sequences support length, iteration, integer indexing and slicing. Lists can be mutated; strings, tuples and ranges cannot. Dictionaries and sets are not sequences. `range` represents a progression without storing every element explicitly.

## Implementation

```python
values = (3, 6, 9)
print(len(values), values[0], values[-1])
print(values[1:])
for n in range(2, 8, 2):
    print(n)
```

## Examples

Use `a, b = (10, 20)` to unpack two values. To interleave two equal-length sequences, iterate over their indices and append the corresponding elements from each.

## Common mistakes

Indexing starts at zero and slice/range stop values are exclusive. An unpacking assignment normally requires the same number of values as names.

## Practice

Predict `list(range(1, 7, 2))`. Modify the step to produce even numbers from 2 to 8. Create a loop that interleaves two equally sized lists.

:::{admonition} Solution / self-check
:class: dropdown
Self-check: `[1, 3, 5]`; `range(2, 9, 2)`; append one element from each list per iteration.
:::

## Related topics

[Strings](../values-and-data-types/strings.md), [Lists](lists.md), [Tuples](tuples.md), [Indexing](../../operations/data-manipulation/indexing.md), [Slicing](../../operations/data-manipulation/slicing.md).
