# Program development process

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem definition](../problem-formulation/problem-definition.md), [Pseudocode](../../foundations/computational-thinking/pseudocode.md)

## Overview

Program development is a cycle of understanding, designing, implementing, testing, debugging and refining a solution.

## Motivation

Starting with a clear plan makes it easier to locate mistakes when results differ from expectations.

## Concept

Begin with requirements; choose representations and a simple algorithm; write a small working implementation; test normal, boundary and invalid situations consistent with the contract; diagnose mismatches before refining. Testing may reveal an unclear requirement and send you back to the problem definition. Document decisions rather than blindly changing code.

## Implementation

```python
hours = 2
minutes = 15
total = hours * 60 + minutes
print(total)
```

Expected output:

```text
135
```

## Examples

For durations in whole hours plus 0–59 minutes, specify total minutes as the output; choose multiplication and addition; test 2h15m = 135 and 0h0m = 0. If a test fails, trace the calculation before deciding what to change.

## Common mistakes

Do not leave testing until the end or treat code that runs as finished.

## Practice

### Create — Apply the concept

Plan, implement and test a conversion of seconds to whole minutes and remaining seconds.

:::{admonition} Hint
:class: dropdown
Use quotient and remainder; specify a non-negative whole-second input.
:::

:::{admonition} Solution / self-check
:class: dropdown
For 125 seconds the expected result is 2 minutes and 5 seconds; zero yields 0 and 0.
:::

## Related topics

- [Debugging](../testing-and-debugging/debugging.md)
- [Test cases](../testing-and-debugging/test-cases.md)
- [Code readability](code-readability.md)
