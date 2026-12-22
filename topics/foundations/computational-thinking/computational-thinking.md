# Computational thinking

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computation](computation.md)

## Overview

Computational thinking turns a problem into a form that can be solved through computation. It involves framing a question, representing information, decomposing work, designing a procedure and evaluating its result.

## Motivation

Suppose a community wants to compare daily water use. A vague request to understand usage is not yet a problem the computer can solve.

## Concept

Identify the desired output, decide what input information is needed, remove irrelevant detail, break the problem into steps and generalise a solution to other cases. These activities may be revisited when a test reveals an incorrect assumption. Decomposition separates subtasks; abstraction selects relevant information. An algorithm describes the operations to perform.

## Implementation

```python
morning = 12
evening = 18
print(morning + evening)
```

Expected output:

```text
30
```

## Examples

For daily volume in litres, collect the two readings, add them and report the total. The same rule applies to another household. If data are missing, determine whether the output should be unavailable or estimated before computing.

## Common mistakes

Do not confuse computational thinking with immediately writing code. A perfectly functioning program can answer the wrong question.

## Practice

### Create — Apply the concept

Describe the input, procedure and output for calculating average daily travel time from two trips.

:::{admonition} Hint
:class: dropdown
State the units, number of trips and whether both trips are required.
:::

:::{admonition} Solution / self-check
:class: dropdown
Two durations in minutes, add them and divide by two; e.g. 20 and 30 yield 25 minutes.
:::

## Related topics

- [Algorithms](algorithms.md)
- [Problem definition](../../problem-solving/problem-formulation/problem-definition.md)
- [Abstraction and decomposition](abstraction-and-decomposition.md)
