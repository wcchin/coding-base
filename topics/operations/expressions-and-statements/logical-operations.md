# Logical operations

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Boolean values](../../representation/values-and-data-types/boolean-values.md), [Comparison operations](comparison-operations.md)

## Overview

Logical operators combine or negate conditions. They allow a program to express requirements involving multiple criteria.

## Motivation

A study site may need to be accessible and open, or a permit may be accepted if either of two conditions holds.

## Concept

and requires both conditions to be truthy; or requires at least one; not reverses a truth value. Python short-circuits: and skips its right operand if the left is falsey, or skips it if the left is truthy. and/or return one of their operands, not necessarily a Boolean; with Boolean operands their results are Boolean. not returns bool.

| A | B | A and B | A or B |
|---|---|---|---|
| False | False | False | False |
| False | True | False | True |
| True | False | False | True |
| True | True | True | True |

## Implementation

```python
age = 20
has_pass = True
print(age >= 18 and has_pass)
print(not has_pass)
print(age < 18 or has_pass)
```

Expected output:

```text
True
False
True
```

## Examples

To avoid division by zero in an expression, test the denominator first, for example denominator != 0 and numerator / denominator > 5. A zero denominator stops evaluation before division.

## Common mistakes

Do not write x == 1 or 2; the second operand is the truthy number 2. Compare x explicitly to both values.

## Practice

### Predict — Apply the concept

Predict the result of each expression before running.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%203%0Aprint(x%20%3D%3D%201%20or%20x%20%3D%3D%202)%0Aprint(x%20%3D%3D%201%20or%202)
:width: 100%
:title: Predict — Logical operations
:::

:::{admonition} Hint
:class: dropdown
The second expression yields one operand rather than a bool.
:::

:::{admonition} Solution / self-check
:class: dropdown
False and 2.
:::

## Related topics

- [Conditional statements](../control-flow/conditional-statements.md)
- [Operator precedence](operator-precedence.md)
