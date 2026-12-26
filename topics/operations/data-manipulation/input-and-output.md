# Input and output

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Strings](../../representation/values-and-data-types/strings.md)

## Overview

Input and output allow a program to exchange information with its environment. Python's input reads a line of text; print displays information.

## Motivation

A calculator is more useful if the user can supply values rather than editing source code each time.

## Concept

The input(prompt) function displays an optional prompt and returns a string without the final newline. Convert numeric text explicitly before arithmetic. print accepts one or more objects and normally separates them by spaces, ending with a newline. Output formatting does not change the values themselves. The CodingBase browser practice editor (including embedded lecture examples) does not currently support interactive `input()` prompts. Use a fixed string to simulate the text returned by `input()`, or run the interactive version in a local Python terminal or IDE console.

## Implementation

```python
raw = "6"
trips = int(raw)
print("Total:", trips * 2)
```

Expected output:

```text
Total: 12
```

## Examples

For actual interactive input, run this program in a local Python terminal or IDE console:

```python
raw = input("Number of trips: ")
trips = int(raw)
print("Total:", trips * 2)
```

For numeric input 6 the output is `Total: 12`. Invalid numerical text raises `ValueError` when converted. Separate obtaining data, calculating and displaying. The text the user enters and the text displayed are external representations; `trips` is bound to an integer within the program.

## Common mistakes

input does not return an integer just because the user types digits. A prompt is not part of the returned value.

## Practice

### Modify — Apply the concept

Change the supplied raw string to 9 and compute total cost at 3 per trip.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=raw%20%3D%20%226%22%0Atrips%20%3D%20int(raw)%0Aprint(%22Total%3A%22%2C%20trips%20*%202)
:width: 100%
:title: Modify — Input and output
:::

:::{admonition} Hint
:class: dropdown
Convert first, then update the multiplication rate.
:::

:::{admonition} Solution / self-check
:class: dropdown
Total: 27.
:::

## Related topics

- [Type conversion](../../representation/values-and-data-types/type-conversion.md)
- [Input–process–output model](../../foundations/computing-fundamentals/input-process-output-model.md)
