# Assertions

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Boolean values](../../representation/values-and-data-types/boolean-values.md), [Test cases](test-cases.md)

## Overview

An assertion states a condition expected to hold at a particular point in a program. Python's assert can detect violations during development.

## Motivation

Assertions can catch broken assumptions while tracing an algorithm or testing a function.

## Concept

assert condition evaluates the condition and raises AssertionError if it is falsey; an optional message helps locate the issue. Use assertions for internal invariants or development checks, not essential input validation, because Python can disable assertions in optimized execution. Invalid user input should be handled explicitly according to the contract.

## Implementation

```python
def minutes(hours):
    return 60 * hours

assert minutes(2) == 120
assert minutes(0) == 0
print("Checks passed")
```

Expected output:

```text
Checks passed
```

## Examples

The assertions check known cases. A program containing assert minutes(2) == 121 would deliberately fail. An assertion is different from a mathematical proof; it checks a condition at runtime for the cases exercised.

## Common mistakes

Avoid side effects inside assertions, and never depend on assert to enforce necessary safety or input checks.

## Practice

### Modify — Apply the concept

Add an assertion for three hours and verify the correct conversion.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20minutes(hours)%3A%0A%20%20%20%20return%2060%20*%20hours%0A%0Aassert%20minutes(2)%20%3D%3D%20120
:width: 100%
:title: Modify — Assertions
:::

:::{admonition} Hint
:class: dropdown
The expected result is given by the specification, not the function.
:::

:::{admonition} Solution / self-check
:class: dropdown
assert minutes(3) == 180.
:::

## Related topics

- [Loop invariants](../algorithms/loop-invariants.md)
- [Preconditions and postconditions](../program-design/preconditions-and-postconditions.md)
