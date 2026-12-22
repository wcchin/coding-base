# Code readability

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Functions](../../operations/functions/functions.md)

## Overview

Readable code communicates intent to another person, including your future self. It is not merely a matter of whether the computer can execute it.

## Motivation

Readable programs are easier to review, test and maintain.

## Concept

Use descriptive names, consistent indentation and whitespace, simple expressions and coherent functions. Comments should explain why a non-obvious choice is made, not repeat the syntax. Give constants meaningful names when their role matters. Preserve behaviour when refactoring and test before and after.

## Implementation

```python
def travel_minutes(hours, minutes):
    minutes_per_hour = 60
    return hours * minutes_per_hour + minutes

print(travel_minutes(2, 15))
```

Expected output:

```text
135
```

## Examples

Compare h*60+m with hours * minutes_per_hour + minutes. Both may compute the same number, but the latter documents the units. For very short formulas conventional mathematical names can be appropriate if explained.

## Common mistakes

Avoid cryptic abbreviations or excessive comments that contradict the code. Readability does not justify changing correct behaviour unintentionally.

## Practice

### Modify — Apply the concept

Improve the names in the code without altering the output.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%208%0Ab%20%3D%203%0Ac%20%3D%20a%20*%20b%0Aprint(c)
:width: 100%
:title: Modify — Code readability
:::

:::{admonition} Hint
:class: dropdown
Suppose a and b represent length and width in metres.
:::

:::{admonition} Solution / self-check
:class: dropdown
Use length_m, width_m and area_m2; output remains 24.
:::

## Related topics

- [Modular programming](modular-programming.md)
- [Program development process](program-development-process.md)
