# Program execution

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Programming environments](../programming-languages/programming-environments.md)

## Overview

Program execution is the process by which source instructions are carried out and program state changes.

## Motivation

Understanding execution helps explain why assignments, errors and outputs happen in a particular order.

## Concept

A Python implementation parses source and executes its meaning. CPython commonly compiles source into bytecode and interprets that bytecode; this is not the same as requiring students to manually invoke a native-code compiler. Invalid syntax can prevent execution; errors during execution may interrupt it. At top level, ordinary statements execute in order unless control flow changes that order.

## Implementation

```python
a = 4
b = a + 3
a = 9
print(a, b)
```

Expected output:

```text
9 7
```

## Examples

First a is bound to 4, then b to the result 7. The third statement rebinds a to 9; b is not recalculated. Printing reads the current bindings.

## Common mistakes

Source code, interpreter and output are distinct. Do not assume an entire program executes simultaneously.

## Practice

### Predict — Apply the concept

What changes if the second and third statements swap order?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%204%0Aa%20%3D%209%0Ab%20%3D%20a%20%2B%203%0Aprint(a%2C%20b)
:width: 100%
:title: Predict — Program execution
:::

:::{admonition} Hint
:class: dropdown
b is calculated using the current binding of a.
:::

:::{admonition} Solution / self-check
:class: dropdown
9 12.
:::

## Related topics

- [Sequential execution](../../operations/control-flow/sequential-execution.md)
- [Code tracing](../../problem-solving/testing-and-debugging/code-tracing.md)
- [Syntax and semantics](../programming-languages/syntax-and-semantics.md)
