# PRIMM

*Status: supplementary draft — pending editorial and technical review.*

**Prerequisites:** None for the approach. [Overview](../problem-formulation/problem-solving-approaches.md).

## Overview

PRIMM is a programming pedagogy organised around Predict, Run, Investigate, Modify and Make. It scaffolds learners from understanding existing code towards creating their own programs.

## Motivation

Beginners often benefit from reasoning about small working programs before starting with a blank editor.

## Concept

| Activity | Purpose |
| --- | --- |
| Predict | Read code and anticipate its result. |
| Run | Execute it and compare the result with the prediction. |
| Investigate | Trace values and explain what each relevant line does. |
| Modify | Change a small part to achieve a new requirement. |
| Make | Create a new program using the ideas learned. |

These activities support inquiry and may be revisited as new information becomes available.

## Worked example

Start with `fare = 12; people = 3; print(fare / people)`. Predict 4.0, run the program, investigate the meanings of the names and division, modify the fare to 20 and people to 4 (5.0), then make a new program to calculate the cost per attendee of a campus event. The new task should require independent choices rather than copying the original example.

## Limitations and common mistakes

Running is not a substitute for prediction or explanation. Modifying a working program is useful, but students also need opportunities to solve unfamiliar tasks independently.

## Practice

### Create — Apply the approach

Make a program that splits a total cost of 36 among 6 people; then add a fixed fee of 6 before dividing.

:::{admonition} Hint
:class: dropdown
Use named values and verify expected outputs before running.
:::

:::{admonition} Solution / self-check
:class: dropdown
36 / 6 = 6.0; (36 + 6) / 6 = 7.0. Explain why the parentheses matter.
:::

## Related topics

- [Problem-solving approaches](../problem-formulation/problem-solving-approaches.md)
- [Socratic inquiry in programming](../problem-formulation/socratic-inquiry-in-programming.md)
- [Program development process](../program-design/program-development-process.md)

## References and further reading

- Computing Education Research, [PRIMM project](https://computingeducationresearch.org/projects/primm/). CodingBase's Predict–Modify–Create exercises are a compatible, distinct format.
