# Type conversion

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Values and literals](values-and-literals.md), [Strings](strings.md)

## Overview

Type conversion creates or obtains a result of another type when a supported conversion exists.

## Motivation

A user may type digits as text, but numeric computations need numeric values.

## Concept

int converts suitable integer text or truncates a finite float towards zero; float converts numeric text or numbers to floating-point; str produces a textual representation. Converting text does not modify the original string. Invalid conversions may raise ValueError or TypeError. Choose the intended type rather than inferring it from appearance.

## Implementation

```python
raw = "12"
count = int(raw)
print(count + 3)
print(int(-3.8))
print(str(count) + " trips")
```

Expected output:

```text
15
-3
12 trips
```

## Examples

A route code `"007"` must often remain text, because converting it to an integer loses its leading zeros. Conversely, numeric text `"12"` can be converted before addition. Decide which fields represent quantities and which represent identifiers before converting.

```python
route = "007"
raw_passengers = "03"
passengers = int(raw_passengers)
print(route, passengers * 2)
```

Expected output: `007 6`. The route retains its width while the passenger count becomes a number. Converting the result back with `str(int(route))` would produce `"7"`, not `"007"`.

## Common mistakes

int("2.5") raises ValueError; it does not parse arbitrary decimal text. int(2.5) truncates rather than rounding.

## Practice

### Modify — Apply the concept

Convert the text "8.5" to a number, multiply by two, and display the result.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=raw%20%3D%20%228.5%22%0A%23%20Convert%20and%20display%20twice%20the%20value
:width: 100%
:title: Modify — Type conversion
:::

:::{admonition} Hint
:class: dropdown
Use float for decimal text.
:::

:::{admonition} Solution / self-check
:class: dropdown
print(float(raw) * 2) displays 17.0.
:::

## Related topics

- [Input and output](../../operations/data-manipulation/input-and-output.md)
- [Programming errors](../../problem-solving/testing-and-debugging/programming-errors.md)
