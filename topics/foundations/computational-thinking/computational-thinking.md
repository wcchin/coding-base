# Computational thinking

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computation](computation.md)

## Overview

Computational thinking turns a problem into a form that can be solved through computation. It involves framing a question, representing information, decomposing work, designing a procedure and evaluating its result.

## Motivation

Suppose a community wants to compare daily water use. A vague request to understand usage is not yet a problem the computer can solve.

## Concept

Identify the desired output, decide what input information is needed, remove irrelevant detail, break the problem into steps and generalise a solution to other cases. These activities may be revisited when a test reveals an incorrect assumption. Decomposition separates subtasks; abstraction selects relevant information. An algorithm describes the operations to perform.

### Data and process

A useful framework for designing computational solutions distinguishes **Data** (what we work with) and **Process** (what we do with it). Each has two complementary components.

| Domain | Component | Question |
|---|---|---|
| Data | Internal representation | How do we represent and organise data within a program? |
| Data | External representation | How do we represent data for input, storage, exchange or interpretation? |
| Process | Operations | What do we do with the information? |
| Process | Control flow | When, in what order and under what conditions do we perform operations? |

Internal representations include values, types, data structures and program state. External representations include input text, files, tables, charts, diagrams and maps. The distinction depends on the program boundary: a file can be output from one program and input to another. Visual representation is one important form of external representation; machine-readable data can also support further computation. Operations include calculations, comparisons and transformations. Control flow includes sequence, selection and iteration, as well as function calls and recursion. Functions and algorithms often combine multiple components.

The components interact rather than form four successive steps. A calculation operates on numerical values, a loop controls how often it runs, and a table can present the results. Decomposition, pattern recognition, abstraction and algorithm design help us decide how to combine the components. Problem formulation, testing and evaluation apply throughout.

### Why this matters for research

Computational thinking helps make questions and assumptions explicit and develop repeatable procedures that can be tested, refined and applied to many observations.

Suppose we want to understand how students travel to campus. We might represent student codes as strings to preserve leading zeros, travel modes as categories and travel times as numbers in minutes. We can calculate and compare durations, repeat the same procedure across records, and present findings as tables or charts, or export the data for another analysis. Choosing the wrong representation can discard information or suggest invalid comparisons. A working program is only part of good research: the question, data and interpretation also need to be sound.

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
- [Data](../../representation/index.md): [Internal representation](../../representation/internal-representation.md) and [External representation](../../representation/external-representation.md)
- [Process](../../operations/index.md): [Operations](../../operations/operations-component.md) and [Control flow](../../operations/control-flow-component.md)
