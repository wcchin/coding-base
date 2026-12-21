# Preconditions and postconditions

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../../operations/functions/functions.md), [Requirements and constraints](../problem-formulation/requirements-and-constraints.md)

## Overview

A precondition describes what must hold when a function is called. A postcondition describes what the function guarantees when it successfully returns, assuming its preconditions hold.

## Motivation

An explicit contract helps a caller know when a function is appropriate and helps its author design tests and reason about correctness.

## Concept

A contract specifies assumptions about valid inputs, expected results and relevant changes to state. It is not the same as an implementation: different algorithms may satisfy the same contract. A precondition is the caller's obligation unless the interface explicitly promises to validate it. A postcondition is the implementation's obligation on successful completion.

## Implementation

```python
def mean_temperature(values):
    """Return the arithmetic mean of a non-empty numeric sequence."""
    if not values:
        raise ValueError("Expected at least one value")
    return sum(values) / len(values)

print(mean_temperature([28, 30, 32]))  # 30.0
```

## Examples

The function requires a non-empty sequence of finite numeric values for an ordinary finite mean (assuming arithmetic does not overflow). It returns their arithmetic mean, subject to floating-point precision, without modifying the sequence. It explicitly rejects an empty sequence; it does not validate every possible invalid element. Binary search similarly requires sorted input to guarantee a correct search result.

## Common mistakes

Passing a handful of tests is not a proof of the postcondition for every valid input. A precondition is not automatically enforced by a docstring. Assertions can express internal assumptions, but ordinary input validation should not rely on assertions that can be disabled.

## Practice

- Predict: what happens if the mean function receives an empty list?
- Modify: define a function that returns the range (largest minus smallest value) of a non-empty list. State its contract first.
- Create: design a function for converting a percentage to a fraction. Decide whether out-of-range values are rejected and state test cases consistent with your choice.

## Related topics

[Loop invariants](../algorithms/loop-invariants.md), [Assertions](../testing-and-debugging/assertions.md), [Edge cases](../testing-and-debugging/edge-cases.md), [Abstraction barriers](abstraction-barriers.md).
