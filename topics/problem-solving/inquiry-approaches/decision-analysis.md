# Decision analysis

*Status: supplementary draft — pending editorial and technical review.*

**Prerequisites:** None for the approach. [Overview](../problem-formulation/problem-solving-approaches.md).

## Overview

Decision analysis helps people compare alternatives using explicit criteria, evidence, uncertainties and preferences. Multi-criteria decision analysis (MCDA) is one family of methods; a weighted score is a simple introductory example, not a universal method.

## Motivation

Code can combine scores consistently, but choosing the criteria and interpreting results require human judgment.

## Concept

| Activity | Purpose |
| --- | --- |
| Frame | Identify the decision, alternatives, stakeholders and constraints. |
| Evaluate | Choose criteria and a consistent scale; assess the options. |
| Compare | Combine evidence using an explicit rule or compare trade-offs. |
| Reflect and decide | Check sensitivity to assumptions, explain the rationale and decide whether more information is needed. |

These activities support inquiry and may be revisited as new information becomes available.

## Worked example

Two routes have illustrative scores from 0 to 10, higher is better. Route A: convenience 8, affordability 4. Route B: convenience 5, affordability 8. With weights 0.6 and 0.4, A scores 6.4 and B scores 6.2. Reversing the weights gives A 5.6 and B 6.8. The preferred route changes with priorities, so the numbers do not replace a decision.

## Limitations and common mistakes

Do not mix incompatible scales or assign arbitrary weights without explanation. Some hard constraints cannot be compensated by high scores elsewhere.

## Practice

### Create — Apply the approach

If convenience and affordability have equal weights, which route has a higher score?

:::{admonition} Hint
:class: dropdown
Compute half of each criterion and add.
:::

:::{admonition} Solution / self-check
:class: dropdown
A = 6.0; B = 6.5. This depends on the invented scores, equal weights and additive model.
:::

## Related topics

- [Problem-solving approaches](../problem-formulation/problem-solving-approaches.md)
- [Socratic inquiry in programming](../problem-formulation/socratic-inquiry-in-programming.md)
- [Program development process](../program-design/program-development-process.md)

## References and further reading

- Department for Communities and Local Government (2009), [Multi-criteria analysis: a manual](https://assets.publishing.service.gov.uk/media/5a790545e5274a2acd18b975/1132618.pdf).
