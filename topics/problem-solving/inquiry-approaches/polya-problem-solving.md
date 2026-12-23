# Pólya's problem-solving process

*Status: supplementary draft — pending editorial and technical review.*

**Prerequisites:** None for the approach. [Overview](../problem-formulation/problem-solving-approaches.md).

## Overview

George Pólya described four complementary activities for solving mathematical problems in *How to Solve It* (1945). They transfer well to programming because they separate understanding a task from implementing its solution.

## Motivation

A program can execute successfully while answering the wrong question. Planning and checking make that difference visible.

## Concept

| Activity | Purpose |
| --- | --- |
| Understand | Identify the goal, inputs, conditions and assumptions. |
| Devise a plan | Choose a strategy; work a small example by hand or draw a diagram. |
| Carry out the plan | Implement the steps and check intermediate results. |
| Look back | Test against the specification, investigate failures and consider a reusable solution. |

![Four activities with a feedback arrow from looking back to understanding.](../../../assets/diagrams/polya-problem-solving.svg)

These activities support inquiry and may be revisited as new information becomes available.

## Worked example

Four people share a bill of $48 equally. Understand: the inputs are total cost and a positive whole-number group size. Plan: divide the total by the number of people. Carry out: 48 / 4 = 12. Look back: 15 / 2 = 7.5, and 0 / 4 = 0; zero people is outside the valid domain. If rounding is required, revisit the specification before changing the code.

## Limitations and common mistakes

Do not treat the four activities as a rigid checklist or assume passing one test proves correctness. Look back can lead to a revised plan or even a revised understanding.

## Practice

### Create — Apply the approach

Plan a program that converts 125 seconds into whole minutes and remaining seconds. What test would distinguish a correct solution from one that simply divides by 60?

:::{admonition} Hint
:class: dropdown
Separate quotient and remainder. Try 60 seconds and 59 seconds.
:::

:::{admonition} Solution / self-check
:class: dropdown
125 gives 2 minutes and 5 seconds; 60 gives 1 and 0; 59 gives 0 and 59.
:::

## Related topics

- [Problem-solving approaches](../problem-formulation/problem-solving-approaches.md)
- [Socratic inquiry in programming](../problem-formulation/socratic-inquiry-in-programming.md)
- [Program development process](../program-design/program-development-process.md)

## References and further reading

- Pólya, G. (1945). *How to Solve It*. Princeton University Press. [Publisher](https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it); [summary of the four activities, University of California, Riverside](https://math.ucr.edu/~res/math133/polya.pdf).
