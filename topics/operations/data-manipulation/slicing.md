# Slicing

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../../representation/values-and-data-types/strings.md), [Indexing](indexing.md)

## Overview

Slicing extracts a portion of a sequence with start, stop and optional step indices.

## Motivation

A record identifier may contain a meaningful prefix or suffix.

## Concept

The notation sequence[start:stop:step] selects positions from start up to but not including stop, advancing by step. Omitted endpoints extend to the appropriate boundary for the step direction. Negative indices count from the end. A slice normally tolerates out-of-range endpoints, unlike single indexing; a zero step is invalid. A string slice is a new result, not a mutation.

## Implementation

```python
code = "SG2027"
print(code[:2])
print(code[2:])
print(code[::-1])
```

Expected output:

```text
SG
2027
7202GS
```

## Examples

To extract a two-character country code from SG2027, take positions 0 and 1, using stop 2. The remaining characters start at index 2. The original string stays unchanged.

## Common mistakes

The stop position is excluded. Slicing a list produces a shallow copy of the selected elements, not necessarily independent nested objects.

## Practice

### Modify — Apply the concept

Extract the year and month from "2027-01-15".

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=date%20%3D%20%222027-01-15%22%0Aprint(date%5B%3A4%5D)%0A%23%20Print%20the%20month
:width: 100%
:title: Modify — Slicing
:::

:::{admonition} Hint
:class: dropdown
The month begins at index 5 and ends before index 7.
:::

:::{admonition} Solution / self-check
:class: dropdown
date[5:7] gives '01'.
:::

## Related topics

- [Indexing](indexing.md)
- [String manipulation](string-manipulation.md)
