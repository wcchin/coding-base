# Python

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Programming languages](programming-languages.md)

## Overview

Python is a general-purpose high-level programming language. This reading introduces the few conventions needed to begin writing small Python 3 programs.

## Motivation

Python lets beginners express computations without managing machine memory allocation manually.

## Concept

Python source is text. Statements run in an execution environment; indentation groups statements into blocks, and comments start with # outside strings. Names refer to objects, whose types determine supported operations. Python is case-sensitive. Built-ins such as print and len are available without importing modules.

## Implementation

```python
# Area of a rectangular garden
length = 8
width = 3
print(length * width)
```

Expected output:

```text
24
```

## Examples

The comment explains the purpose; assignments name the quantities; print displays the product. Values and output are distinct from the source text. Save scripts with a .py extension or run them in an interactive interpreter.

## Common mistakes

A comment is not executed, and Python does not treat Length and length as the same name. Indentation is meaningful.

## Practice

### Modify — Apply the concept

Calculate a garden's area for length 9 and width 4.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=length%20%3D%208%0Awidth%20%3D%203%0Aprint(length%20*%20width)
:width: 100%
:title: Modify — Python
:::

:::{admonition} Hint
:class: dropdown
Change the two assigned values, not the product rule.
:::

:::{admonition} Solution / self-check
:class: dropdown
36.
:::

## Related topics

- [Variables](../../representation/variables-and-objects/variables.md)
- [Programming environments](programming-environments.md)
- [Syntax and semantics](syntax-and-semantics.md)
