# Program development process

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem definition](../problem-formulation/problem-definition.md), [Pseudocode](../../foundations/computational-thinking/pseudocode.md)

## Overview

Program development is a cycle of understanding, designing, implementing, testing, debugging and refining a solution.

## Motivation

Starting with a clear plan makes it easier to locate mistakes when results differ from expectations.

## Concept

The [problem-solving approaches](../problem-formulation/problem-solving-approaches.md) reading introduces Pólya's four-part process. In programming, we can make the implementation, testing and evaluation work explicit:

1. Understand the requirements, inputs, outputs and constraints.
2. Design a solution using suitable representations and an algorithm.
3. Implement a small working program.
4. Test it against independently calculated expectations, including boundary cases.
5. Evaluate the evidence, diagnose discrepancies and refine the solution.

![Five stages of program development: understand, design, implement, test and evaluate, with a feedback arrow from evaluate to understand.](../../../assets/diagrams/program-development-cycle.svg)

These stages are not strictly sequential. A failed test may reveal a coding mistake, a poor design or an unclear requirement. Return to the relevant stage rather than blindly editing code. Once the solution works for the intended domain, consider what can be generalised and reused.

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
- [Programming patterns](../programming-patterns/index.md)

## Further reading

- [CS1010S: Introduction to problem solving](https://www.comp.nus.edu.sg/~nityalak/CS1010S/Problem_Solving/Introduction/) — an adaptation of Pólya's process to programming, with reflection and generalisation.
