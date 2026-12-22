# Expressions and statements

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Values and literals](../../representation/values-and-data-types/values-and-literals.md)

## Overview

An expression produces a value; a statement performs a language-level action. Understanding the distinction clarifies how programs execute.

## Motivation

A fare calculation can be evaluated by itself or included in an assignment or function call.

## Concept

Literals, names, operator combinations and function calls can form expressions. An assignment statement evaluates an expression and binds the result. A standalone expression statement can call a function for its effects. An if statement controls which statements execute. Not every statement is an expression.

## Implementation

```python
fare = 3 * 2
print(fare + 1)
```

Expected output:

```text
7
```

## Examples

3 * 2 yields 6; the assignment binds fare to 6. fare + 1 yields 7 and print displays it. The expression does not rebind fare.

## Common mistakes

An expression evaluated alone in a script need not display its result. print explicitly displays a value.

## Practice

### Predict — Apply the concept

Which expression is evaluated before assignment, and what is printed?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%204%20%2B%205%0Ax%20%2B%202%0Aprint(x)
:width: 100%
:title: Predict — Expressions and statements
:::

:::{admonition} Hint
:class: dropdown
The unassigned expression does not change x.
:::

:::{admonition} Solution / self-check
:class: dropdown
9.
:::

## Related topics

- [Assignment](assignment.md)
- [Arithmetic operations](arithmetic-operations.md)
