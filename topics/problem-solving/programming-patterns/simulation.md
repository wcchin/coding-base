# Simulation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Variables](../../representation/variables-and-objects/variables.md), [Requirements and constraints](../problem-formulation/requirements-and-constraints.md).

## Overview

Simulation is the execution of a model to explore how a system behaves under specified conditions. A simulation may be deterministic or stochastic (using random draws).

## Motivation

A simple model of a service queue can help explore how arrivals and available capacity affect the number of people waiting, even before real observations are available.

## Concept

Identify the state, update rules, initial conditions, input scenario, time step and outputs. Update state in a documented order; for a queue, arrivals can be added before serving people. Deterministic simulations give the same results for the same inputs. Stochastic simulations use random draws from specified distributions; a seeded pseudo-random generator can support repeatability, and repeated runs are needed to assess variability. A simulation represents assumptions, not a prediction guaranteed to match reality.

## Implementation

```python
arrivals = [3, 5, 1, 0]
capacity = 2
queue = 0
for day, new_people in enumerate(arrivals, start=1):
    queue += new_people
    served = min(queue, capacity)
    queue -= served
    print(day, queue)
```

Expected output:

```text
1 1
2 4
3 3
4 1
```

## Examples

| Day | Arrivals | Served | Queue after service |
|---:|---:|---:|---:|
| 1 | 3 | 2 | 1 |
| 2 | 5 | 2 | 4 |
| 3 | 1 | 2 | 3 |
| 4 | 0 | 2 | 1 |

The queue cannot become negative because served is limited by the available people. For a stochastic extension, generate arrivals using a specified distribution and record the seed and assumptions. Compare multiple runs rather than drawing conclusions from one random outcome.

## Common mistakes

Do not confuse model output with observed data. Changing update order can change results. Check invariants, boundary cases and assumptions before interpreting an outcome.

## Practice

### Modify — Apply the concept

Run the same scenario with capacity 3 instead of 2. Compare the final queue.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=arrivals%20%3D%20%5B3%2C%205%2C%201%2C%200%5D%0Acapacity%20%3D%202%0Aqueue%20%3D%200%0Afor%20day%2C%20arrivals_today%20in%20enumerate(arrivals%2C%20start%3D1)%3A%0A%20%20%20%20queue%20%2B%3D%20arrivals_today%0A%20%20%20%20queue%20-%3D%20min(queue%2C%20capacity)%0A%20%20%20%20print(day%2C%20queue)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Change capacity but keep the same arrival sequence to isolate its effect.
:::

:::{admonition} Solution / self-check
:class: dropdown
Queue after each day: 0, 2, 0, 0. Final queue is 0.
:::

### Predict — Initial state

What happens if no people arrive and there are initially no people waiting?

:::{admonition} Hint
:class: dropdown
The number served cannot exceed the number waiting.
:::

:::{admonition} Solution / self-check
:class: dropdown
The queue remains zero.
:::

### Create — Track cumulative service

Extend the program to track the total number of people served. Check whether arrivals equal cumulative service plus the final queue when the initial queue is zero.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=arrivals%20%3D%20%5B3%2C%205%2C%201%2C%200%5D%0Acapacity%20%3D%202%0Aqueue%20%3D%200%0Aserved_total%20%3D%200%0A%23%20Update%20queue%20and%20service%20totals%20for%20each%20day%0Aprint(served_total%2C%20queue)
:width: 100%
:title: Create — Track cumulative service
:::

:::{admonition} Hint
:class: dropdown
Accumulate served in each iteration.
:::

:::{admonition} Solution / self-check
:class: dropdown
8 served, 1 waiting; nine arrivals in total.
:::

## Related topics

- [Accumulation](accumulation.md)
- [Validation](validation.md)
- [Computational thinking](../../foundations/computational-thinking/computational-thinking.md)
