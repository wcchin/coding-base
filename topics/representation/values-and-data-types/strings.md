# Strings

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Values and literals](values-and-literals.md).

## Overview

Represent text using `str`.

## Motivation

Names, labels and identifiers may look numeric but need text representation.

## Concept

A string is an immutable sequence of Unicode characters. Quotes delimit string literals; they are not part of the value. Use `len(text)` to count characters, indexing to retrieve one character and slicing to extract a portion. The `+` operator concatenates strings, and multiplying a string by a non-negative integer repeats it. Methods such as `upper()` return a result without changing the original string.

## Implementation


```python
print("Bus")
print("Bus" + " fare")
print("007")
```


## Examples

Keep the leading zero in an identifier by storing it as text.
```python
route = "007"
print(route)
```


A fixed-width code can combine several pieces of information. For example, in `"p052"`, the first character identifies a pickup zone, the next two identify a shelf, and the final character records the number of packages.

```python
code = "p052"
label = code[0].upper() + code[1:3]
packages = int(code[3])
print(label, packages * 80)
print(code)
```

The output is:

```text
P05 160
p052
```

The slice excludes its stop position. Keep the shelf digits as text so the leading zero remains; convert only the package count to an integer for arithmetic (here, a handling fee of 80 cents per package).

## Common mistakes

Text containing digits is not automatically a number. `"5" + "2"` produces the string `"52"`. Likewise, `"3" * 2` produces `"33"`, whereas `3 * 2` produces the number 6. Calling `code.upper()` without saving its result does not change the original string.

## Practice

### Modify — Label an expense

Change the labels to print Bus fare.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(%22Train%22%20%2B%20%22%20ticket%22)
:width: 100%
:title: Modify — Label an expense
:::

:::{admonition} Hint
:class: dropdown
Change both string literals.
:::

:::{admonition} Solution / self-check
:class: dropdown
Use `print("Bus" + " fare")`.
:::

## Related topics

- [Values and literals](values-and-literals.md)
- [Variables](../variables-and-objects/variables.md)
- [Indexing](../../operations/data-manipulation/indexing.md)
- [Slicing](../../operations/data-manipulation/slicing.md)
- [String manipulation](../../operations/data-manipulation/string-manipulation.md)
