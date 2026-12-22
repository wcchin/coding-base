# Programming errors

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Syntax and semantics](../../foundations/programming-languages/syntax-and-semantics.md)

## Overview

Programming errors can arise when source violates syntax rules, when execution fails, or when a valid execution produces the wrong result.

## Motivation

Distinguishing these categories helps select an effective diagnostic strategy.

## Concept

A syntax error means invalid source structure; a runtime exception occurs during execution, such as dividing by zero or referencing an undefined name; a logic error means the computation fails its specification despite successful execution. Some exceptions are deliberately raised when invalid inputs are detected. Read diagnostic messages and compare outputs to requirements.

## Implementation

```python
distance = 12
time = 3
print(distance / time)
```

Expected output:

```text
4.0
```

## Examples

If time were zero, division would raise ZeroDivisionError. If the formula incorrectly multiplied distance by time, it would run but return 36 rather than 4. A missing closing parenthesis would be a syntax error. These are different faults needing different fixes.

## Common mistakes

Do not suppress all errors or randomly modify code. Diagnose the first relevant error and test after the smallest correction.

## Practice

### Modify — Apply the concept

The code runs but computes a wrong mean. Correct it.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(10%20%2B%2020%20%2F%202)
:width: 100%
:title: Modify — Programming errors
:::

:::{admonition} Hint
:class: dropdown
Check the grouping of the sum.
:::

:::{admonition} Solution / self-check
:class: dropdown
print((10 + 20) / 2) produces 15.0.
:::

## Related topics

- [Debugging](debugging.md)
- [Test cases](test-cases.md)
