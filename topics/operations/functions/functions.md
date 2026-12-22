# Functions

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Expressions and statements](../expressions-and-statements/expressions-and-statements.md)

## Overview

A function is a reusable unit of computation that can receive arguments, execute a body and return a result.

## Motivation

Functions help avoid duplication and allow us to name a meaningful operation such as converting distance or computing area.

## Concept

A def statement creates a function object and binds its name. The body is not executed merely by defining it. Calling the function binds parameters to supplied argument objects and runs its body. return transfers control back to the caller with a result; if no explicit return is reached, the result is None. Indentation defines the body.

## Implementation

```python
def area(length, width):
    return length * width

print(area(5, 3))
print(area(2, 4))
```

Expected output:

```text
15
8
```

## Examples

The two calls run the same implementation with different argument values. Each call receives its own parameter bindings. A function that calculates a value should usually return it so callers can reuse it; display can be a separate step.

## Common mistakes

Do not confuse defining a function with calling it, or print with return. Avoid naming a custom function after a built-in.

## Practice

### Create — Apply the concept

Define a function kilometres(metres) that returns distance in kilometres. Verify with 2500 and 0 metres.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Define%20kilometres%20here%0A%23%20Test%20with%202500%20and%200
:width: 100%
:title: Create — Functions
:::

:::{admonition} Hint
:class: dropdown
Divide the argument by 1000 and return the result.
:::

:::{admonition} Solution / self-check
:class: dropdown
def kilometres(metres): return metres / 1000; call results 2.5 and 0.0.
:::

## Related topics

- [Parameters and arguments](parameters-and-arguments.md)
- [Return values](return-values.md)
- [Variable scope](variable-scope.md)
