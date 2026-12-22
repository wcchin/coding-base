# For loops

*Status: draft — editorial content approved by instructor (22 December 2026); final technical checks pending.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Assignment](../expressions-and-statements/assignment.md), [Arithmetic operations](../expressions-and-statements/arithmetic-operations.md).

## Overview

A for loop repeats a block of code once for each item in a collection or other iterable (an object that can provide items one by one). It is useful when a program needs to perform a similar operation on multiple items, or repeat an action a known number of times.

After this reading, you should be able to trace a Python for loop, select an appropriate range of integers, and use repeated calculations to build a result.

## Motivation

Printing three lines can be done by writing three `print()` statements. This becomes inconvenient when we need to print a hundred lines, or when the number of lines changes. A loop lets us express the repeated instruction once.

```python
for i in range(3):
    print("Hello")
```

The program prints `Hello` three times. The repeated instruction is the indented line. Changing the argument of `range()` changes the number of repetitions.

## Concept

### Iteration and control flow

An **iteration** is one execution of the loop body. A for loop obtains items one at a time, binds the loop variable to the current item, executes the body, and then proceeds to the next item. When no items remain, execution continues with the statement after the loop.

```python
for i in range(3):
    print(i)
print("Done")
```

| Iteration | Current value of `i` | Output |
|---|---:|---|
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 2 | 2 |
| After loop | — | Done |

The loop variable is an ordinary name that is rebound at each iteration. We need not initialise it ourselves when it is introduced by the for statement. In this example, `print("Done")` is not part of the loop body because it is not indented.

### Choosing a range

Python's `range()` describes a sequence of integers. It does not include its stopping value. When only one argument is supplied, the sequence starts at 0 and increases by 1. We can also specify a starting value and a step:

| Expression | Values produced |
|---|---|
| `range(4)` | 0, 1, 2, 3 |
| `range(1, 5)` | 1, 2, 3, 4 |
| `range(2, 9, 2)` | 2, 4, 6, 8 |
| `range(5, 1, -1)` | 5, 4, 3, 2 |
| `range(0)` | No values |

The step cannot be zero. A positive step moves towards a larger stop; a negative step moves towards a smaller stop. If the start and step cannot produce any values before the stopping boundary, the loop runs zero times.

## Implementation

A for statement has a header containing the keyword `for`, a loop variable, the keyword `in`, an iterable and a colon. Its body is indented, conventionally by four spaces.

```python
for number in range(1, 4):
    doubled = number * 2
    print(number, doubled)
print("Finished")
```

Both indented statements run once per value of `number`. The final unindented line runs once, after the loop. The output is:

```text
1 2
2 4
3 6
Finished
```

For loops are not restricted to ranges. For example, a string is an iterable whose items are its individual characters:

```python
for character in "GIS":
    print(character)
```

This prints G, I and S on separate lines. Later, you can use the same pattern with [lists](../../representation/collections/lists.md) and other [sequences](../../representation/collections/sequences.md).

## Examples

### Accumulating a total

A common use of a loop is to build a result from repeated updates. Suppose a reading log records 10 pages per day for three days:

```python
total_pages = 0
for day in range(1, 4):
    pages = 10
    total_pages = total_pages + pages
print(total_pages)
```

| Point in execution | `day` | `pages` | `total_pages` |
|---|---:|---:|---:|
| Before loop | — | — | 0 |
| After first iteration | 1 | 10 | 10 |
| After second iteration | 2 | 10 | 20 |
| After third iteration | 3 | 10 | 30 |

The program prints `30`. The initial total is set before the loop and updated inside it. The final result is printed afterwards. This pattern is called [accumulation](../../problem-solving/programming-patterns/accumulation.md).

### Simulating repeated measurements

If four successive monitoring periods receive 2, 4, 6 and 8 observations respectively, we can calculate and display the running total.

```python
total = 0
for period in range(1, 5):
    observations = period * 2
    total = total + observations
    print(period, total)
```

This prints the period and cumulative number of observations: `1 2`, `2 6`, `3 12` and `4 20`, on separate lines. Printing inside the loop makes each intermediate result visible rather than only the final total.

## Common mistakes

- **Off-by-one errors:** `range(1, 5)` does not include 5. To include it, use `range(1, 6)`.
- **Incorrect indentation:** decide whether an instruction should execute during every iteration or only once after completion.
- **Resetting a running total:** placing `total = 0` inside the loop erases the previous total on each iteration. Initialise it before the loop.
- **Depending on an iteration that may never happen:** a loop over `range(0)` never runs its body. Do not assume that a variable first assigned inside the loop is always available afterwards.
- **Changing the loop variable to control the number of iterations:** the next iteration rebinds the variable to the next item. Choose the range or iterable itself to control the values.

## Practice

### Predict — Trace a loop

Before running, write down the successive values of `i` and the exact output. How many iterations occur? Why is the last printed number 3 even though `range(3)` excludes 3?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20i%20in%20range(3)%3A%0A%20%20%20%20print(i%20%2B%201)
:width: 100%
:title: Predict — Trace a loop
:::

:::{admonition} Hint
:class: dropdown
Track the loop variable separately from the expression passed to print.
:::

:::{admonition} Solution / self-check
:class: dropdown
The sequence of `i` values is 0, 1, 2. There are three iterations, printing 1, 2 and 3 on separate lines. The output is one more than the current loop variable.
:::

### Modify — Odd numbers

Change the program to print 1, 3, 5, 7, 9 on separate lines. First identify what the current program produces. Which part of the expression needs to change, and which part should stay the same?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20i%20in%20range(5)%3A%0A%20%20%20%20print(i%20*%202)
:width: 100%
:title: Modify — Odd numbers
:::

:::{admonition} Hint
:class: dropdown
Add one to each even number. Keep the five iterations.
:::

:::{admonition} Solution / self-check
:class: dropdown
A solution is `print(i * 2 + 1)` inside the same loop. A different valid solution is to iterate over `range(1, 10, 2)` and print each value.
:::

### Create — Total from 1 to 100

Write a loop that calculates and prints the sum of all integers from 1 to 100 inclusive. Use a running total rather than the built-in sum function. Before testing, consider where the total should be initialised and where the final print should appear.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Write%20your%20code%20here%0A
:width: 100%
:title: Create — Total from 1 to 100
:::

:::{admonition} Hint
:class: dropdown
Start with total = 0 before the loop. Choose a range that includes 100. Update the total during every iteration.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected output: `5050` on one line. One solution:

```python
total = 0
for number in range(1, 101):
    total = total + number
print(total)
```

Try an empty range or a range containing just one value. The same pattern should produce 0 for an empty range and that one value for a single-item range.
:::

## Related topics

- [Sequential execution](sequential-execution.md)
- [While loops](while-loops.md)
- [Nested control structures](nested-control-structures.md)
- [Sequences](../../representation/collections/sequences.md)
- [Accumulation](../../problem-solving/programming-patterns/accumulation.md)
