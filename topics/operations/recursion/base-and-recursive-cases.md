# Base and recursive cases

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../functions/functions.md), [Recursive functions](recursive-functions.md).

## Overview

The base case returns a result without further recursion. The recursive case reduces the problem to one or more simpler instances and combines their results.

## Motivation

Separating these cases is essential for both correctness and termination.

## Concept

Define the input domain first. Identify the simplest valid instances and their answers. In the recursive case, specify a smaller instance using a measure such as n, length, or number of nodes; show that it moves toward a base case after finitely many steps. Check that the smaller solution actually supports the required result. More than one base case may be needed; for Fibonacci numbers, n=0 and n=1 are separate base cases.

## Implementation

```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(472))
print(digit_sum(0))
```

Expected output:

```text
13
0
```

## Examples

The contract is a non-negative integer. For 472, the last digit 2 is combined with digit_sum(47), which contributes 7 plus digit_sum(4). The base case returns 4. The measure (the number of digits for n >= 10) decreases, and every integer eventually reaches a one-digit value. The result is 2+7+4=13.

## Common mistakes

A base case must be correct, not simply stop execution. Repeatedly subtracting a quantity that may skip the base case can fail. Validate the domain if the recursion cannot handle other inputs.

## Practice

### Create — Apply the concept

Write a recursive power(base, exponent) function for a non-negative integer exponent. Try 2 raised to 3 and 5 raised to 0.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Define%20power(base%2C%20exponent)%0A%23%20Test%20the%20two%20cases
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Any base to exponent zero is defined here as one; multiply by the base and reduce exponent by one.
:::

:::{admonition} Solution / self-check
:class: dropdown
Return 1 for exponent 0; otherwise return base * power(base, exponent-1). Expected 8 and 1.
:::

## Related topics

- [Call stack](call-stack.md)
- [Recursive functions](recursive-functions.md)
- [Preconditions and postconditions](../../problem-solving/program-design/preconditions-and-postconditions.md)
