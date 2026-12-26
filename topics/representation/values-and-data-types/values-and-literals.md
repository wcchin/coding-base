# Values and literals

*Status: draft — pilot reading, pending review.*

**Prerequisites:** Basic program execution.

## Overview

Distinguish a value from the notation used to write it, and identify common Python types.

## Motivation

A program needs to distinguish a quantity from its textual label.

## Concept

A value is information a program operates on. A literal is source notation for a value, such as `12`, `2.5`, or `'12'`. A type determines supported operations. Python values are objects.

| Literal | Type | Example meaning |
|---|---|---|
| `12` | `int` | Number of trips |
| `2.5` | `float` | Travel time in hours |
| `"012"` | `str` | An identifier with a leading zero |
| `True` | `bool` | Whether a journey is direct |

Choose a type according to what the information means and how it will be used, rather than its appearance. For example, a numeric-looking identifier should usually remain text, while a travel duration can support arithmetic. A number also needs a meaningful unit: the integer 150 could mean cents, seconds or metres. The type alone does not supply that context.

## Implementation


```python
print(type(12))
print(type(2.5))
print(type("12"))
```


## Examples

A count of meals is an integer; a price can be represented in whole cents as an integer for exact cent-level calculations; a shop name is a string. Floating-point values can represent approximate numerical quantities.
```python
print(12 + 3)
print("12" + "3")
```


## Common mistakes

Quotation marks change numeric notation into text. The examples print 15 and 123 respectively.

## Practice

### Predict — Numbers and text

Predict both lines before running.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(4%20%2B%202)%0Aprint(%224%22%20%2B%20%222%22)
:width: 100%
:title: Predict — Numbers and text
:::

:::{admonition} Hint
:class: dropdown
Addition and concatenation differ.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected: 6 and 42.
:::

## Related topics

- [Integers](integers.md)
- [Floating-point numbers](floating-point-numbers.md)
- [Strings](strings.md)
- [Variables](../variables-and-objects/variables.md)
- [Representation overview](../index.md)
