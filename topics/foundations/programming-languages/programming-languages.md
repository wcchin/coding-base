# Programming languages

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computation](../computational-thinking/computation.md)

## Overview

A programming language is a system of notation with rules for expressing computations that a computer can execute through an implementation.

## Motivation

Different languages can implement the same algorithm, but vary in syntax, abstraction and execution environments.

## Concept

Syntax specifies legal forms; semantics specifies their meaning. A language implementation translates or executes source code. High-level languages provide abstractions such as strings and collections; low-level notation exposes more machine details. Neither is universally better: choice depends on task, tools and audience.

## Implementation

```python
length = 5
width = 3
print(length * width)
```

Expected output:

```text
15
```

## Examples

This Python program calculates a rectangle's area. In another language delimiters and declarations may differ, but multiplication and the intended output remain the same.

## Common mistakes

Do not confuse an algorithm with a language or a programming language with its editor.

## Practice

### Predict — Apply the concept

Which part would change if the same area algorithm were written in a different language?

:::{admonition} Hint
:class: dropdown
Separate the computational method from its syntax.
:::

:::{admonition} Solution / self-check
:class: dropdown
Syntax and implementation details may change, but the inputs, multiplication rule and output remain.
:::

## Related topics

- [Python](python.md)
- [Syntax and semantics](syntax-and-semantics.md)
- [Program execution](../computing-fundamentals/program-execution.md)
