# Test cases

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Requirements and constraints](../problem-formulation/requirements-and-constraints.md), [Functions](../../operations/functions/functions.md)

## Overview

A test case specifies input, expected behaviour and a way to compare the observed result with the expectation.

## Motivation

Tests make correctness claims concrete and help catch mistakes during later changes.

## Concept

Derive expected results from the specification, not from the implementation being tested. Include typical inputs, boundaries, special valid cases and separately invalid inputs according to the contract. A test that fails demonstrates a mismatch; passing selected tests is evidence but not proof of general correctness.

## Implementation

```python
def discount(price):
    if price >= 100:
        return price * 0.9
    return price

assert discount(50) == 50
assert discount(100) == 90
assert discount(200) == 180
print("Tests passed")
```

Expected output:

```text
Tests passed
```

## Examples

| Input | Expected | Purpose |
|---:|---:|---|
| 50 | 50 | No discount |
| 99 | 99 | Just below threshold |
| 100 | 90 | At threshold |
| 200 | 180 | Above threshold |

The remaining test for 99 can be added. Monetary computations may need a separate precise-number policy; here use exactly representable outputs for simple illustration.

## Common mistakes

Do not calculate the expected value using the same potentially faulty function. Do not test only one example.

## Practice

### Modify — Apply the concept

Add a test for a price of 99; predict what would happen if >= were changed to >.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20discount(price)%3A%0A%20%20%20%20if%20price%20%3E%3D%20100%3A%0A%20%20%20%20%20%20%20%20return%20price%20*%200.9%0A%20%20%20%20return%20price%0A%0Aassert%20discount(100)%20%3D%3D%2090
:width: 100%
:title: Modify — Test cases
:::

:::{admonition} Hint
:class: dropdown
The boundary case at 100 distinguishes the alternatives.
:::

:::{admonition} Solution / self-check
:class: dropdown
assert discount(99) == 99; changing >= to > fails the test at 100.
:::

## Related topics

- [Edge cases](edge-cases.md)
- [Assertions](assertions.md)
- [Debugging](debugging.md)
