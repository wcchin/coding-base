# Validation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Requirements and constraints](../problem-formulation/requirements-and-constraints.md), [Conditional statements](../../operations/control-flow/conditional-statements.md)

## Overview

Validation checks whether supplied data satisfy stated constraints before further processing.

## Motivation

Invalid records or impossible measurement ranges can distort an analysis even if numeric operations run successfully.

## Concept

Begin with a contract, then check the relevant type, range or structure. Validation is not identical to type conversion; a converted number may still violate a range. Decide whether to reject, report or request corrected data. A guard can prevent an invalid calculation. Do not silently change valid input.

## Implementation

```python
count = -2
if count < 0:
    print("Invalid count")
else:
    print(count * 3)
```

Expected output:

```text
Invalid count
```

## Examples

The task accepts non-negative counts. A negative count is rejected before multiplication; zero is valid and yields zero. A user-entered nonnumeric string also requires separate conversion handling.

## Common mistakes

Checking x <= 0 would incorrectly reject zero if zero is valid. Validate the meaning rather than applying an arbitrary filter.

## Practice

### Modify — Apply the concept

Validate inclusive percentage values from 0 to 100; print Valid or Invalid. Test 0, 100 and 101.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=percentage%20%3D%20101%0A%23%20Add%20validation
:width: 100%
:title: Modify — Validation
:::

:::{admonition} Hint
:class: dropdown
Use a chained comparison or combine two comparisons with and.
:::

:::{admonition} Solution / self-check
:class: dropdown
if 0 <= percentage <= 100: print('Valid') (with proper indentation and else for Invalid).
:::

## Related topics

- [Edge cases](../testing-and-debugging/edge-cases.md)
- [Preconditions and postconditions](../program-design/preconditions-and-postconditions.md)
