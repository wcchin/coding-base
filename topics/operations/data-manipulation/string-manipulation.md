# String manipulation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../../representation/values-and-data-types/strings.md), [Slicing](slicing.md)

## Overview

String operations transform, inspect and combine text without changing the original string object.

## Motivation

Cleaning labels before comparison helps avoid mismatches due to case or unwanted spaces.

## Concept

Methods such as strip, lower, upper, replace and split return results; strings are immutable. strip removes leading and trailing whitespace by default, not internal spaces; replace substitutes matching substrings; split without an argument separates runs of whitespace. Combining text with + concatenates strings.

## Implementation

```python
raw = "  North Park  "
clean = raw.strip().lower()
print(clean)
print(raw == clean)
print(clean.replace(" ", "_"))
```

Expected output:

```text
north park
False
north_park
```

## Examples

Store the transformed result in a new name or rebind the original name. To build an identifier, replace internal spaces explicitly after stripping the ends.

## Common mistakes

Calling raw.strip() alone does not modify raw. Do not strip a meaningful identifier without checking its intended format.

## Practice

### Modify — Apply the concept

Clean "  Central Library  " and convert it to "central_library".

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=raw%20%3D%20%22%20%20Central%20Library%20%20%22%0Aprint(raw.strip().lower())
:width: 100%
:title: Modify — String manipulation
:::

:::{admonition} Hint
:class: dropdown
Add replace with a space and underscore.
:::

:::{admonition} Solution / self-check
:class: dropdown
central_library.
:::

## Related topics

- [Type conversion](../../representation/values-and-data-types/type-conversion.md)
- [Indexing](indexing.md)
