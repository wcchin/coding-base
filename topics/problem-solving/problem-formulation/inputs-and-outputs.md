# Inputs and outputs

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem definition](problem-definition.md)

## Overview

Inputs are the information a computation receives; outputs are the results it is expected to produce.

## Motivation

Clearly specified inputs and outputs make solutions easier to implement and test.

## Concept

Specify type, meaning, units, valid ranges and required structure. Distinguish inputs from internal working variables, and outputs from temporary debug messages. A program can accept data through the keyboard, arguments or files, and deliver output as text, a value or stored data.

## Implementation

```python
length_m = 2500
print(length_m / 1000)
```

Expected output:

```text
2.5
```

## Examples

Input: a non-negative number of metres. Output: distance in kilometres. A test with zero metres should yield zero. A negative distance is outside this contract unless explicitly defined.

## Common mistakes

A label such as 'length' does not specify units. A printed number without context can be misinterpreted.

## Practice

### Create — Apply the concept

Specify and test a conversion from centimetres to metres for 0, 150 and 250 cm.

:::{admonition} Hint
:class: dropdown
There are 100 centimetres in a metre.
:::

:::{admonition} Solution / self-check
:class: dropdown
Input non-negative centimetres; divide by 100; expected 0, 1.5, 2.5 metres.
:::

## Related topics

- [Input–process–output model](../../foundations/computing-fundamentals/input-process-output-model.md)
- [Test cases](../testing-and-debugging/test-cases.md)
