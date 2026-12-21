# Edge cases

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Test cases](test-cases.md), [Requirements and constraints](../problem-formulation/requirements-and-constraints.md)

## Overview

An edge case is an input or situation near the boundary of the permitted problem domain, or an unusual configuration that exposes a hidden assumption. Invalid inputs are a related but distinct category.

## Motivation

Programs can work for typical inputs while failing at the first or last item, at a threshold, or when no data is available.

## Concept

Identify the input contract first. Consider minimum and maximum permitted sizes, empty and single-element collections when valid, equality at thresholds, repeated values, values at the beginning and end of sequences, and invalid inputs separately. State the expected result before running the program.

## Implementation

```python
def first_above(values, threshold):
    for i, value in enumerate(values):
        if value > threshold:
            return i
    return None

assert first_above([4, 7, 9], 6) == 1
assert first_above([7, 4], 6) == 0
assert first_above([4, 6, 7], 6) == 2
assert first_above([6], 6) is None
assert first_above([], 6) is None
```

## Examples

The contract above accepts an empty sequence and returns None if no value is strictly larger than the threshold. The tests check a typical match, first and last positions, equality and empty input. If the task instead asked for an index greater than or equal to the threshold, the equality test would need a different expected result.

## Common mistakes

Do not treat a correct index of zero as false when checking whether a result exists; compare with None explicitly. Do not assume every valid sequence has an item at index zero. Tests help discover failures but cannot by themselves guarantee correctness for all inputs.

## Practice

- Predict: which assertion would fail if the comparison were changed from > to >=?
- Modify: change the function and tests to meet a new inclusive threshold contract.
- Create: design normal, boundary and invalid-input tests for a function accessing a list by a non-negative index. Document how invalid positions should be handled.

## Related topics

[Indexing](../../operations/data-manipulation/indexing.md), [Assertions](assertions.md), [Loop invariants](../algorithms/loop-invariants.md), [Preconditions and postconditions](../program-design/preconditions-and-postconditions.md).
