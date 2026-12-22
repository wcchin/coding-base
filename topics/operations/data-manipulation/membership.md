# Membership

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../../representation/values-and-data-types/strings.md)

## Overview

Membership tests whether a value occurs in a collection or a substring occurs in a string.

## Motivation

Membership is useful when checking whether text contains a marker or a category appears in available data.

## Concept

The expression value in collection returns a Boolean. not in tests absence. For strings, in checks for a contiguous substring, with case-sensitive matching. For lists, it checks whether an element compares equal to the target; for dictionaries it checks keys by default. Membership does not return an index or count.

## Implementation

```python
label = "North Park"
print("Park" in label)
print("park" in label)
print("East" not in label)
```

Expected output:

```text
True
False
True
```

## Examples

If a label contains Park, the first check is True. The same letters in lowercase are different. Searching for an empty substring returns True for any string, including an empty string.

## Common mistakes

Do not confuse membership with equality: a substring can occur within a much longer string.

## Practice

### Predict — Apply the concept

Predict the three membership results.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=text%20%3D%20%22rainfall%22%0Aprint(%22rain%22%20in%20text)%0Aprint(%22rnf%22%20in%20text)%0Aprint(%22%22%20in%20text)
:width: 100%
:title: Predict — Membership
:::

:::{admonition} Hint
:class: dropdown
Substrings must be contiguous.
:::

:::{admonition} Solution / self-check
:class: dropdown
True, False, True.
:::

## Related topics

- [Boolean values](../../representation/values-and-data-types/boolean-values.md)
- [Conditional statements](../control-flow/conditional-statements.md)
