# Variables

*Status: draft — editorial content approved by instructor (22 December 2026); final technical checks pending.*

**Prerequisites:** [Values and literals](../values-and-data-types/values-and-literals.md).

## Overview

A variable in Python is a name bound to an object. A variable lets a program refer to information and use it again without writing the same value repeatedly.

After this reading, you should be able to define meaningful names, assign values to them, and trace how name bindings change as a program executes.

## Motivation

Suppose we want to calculate the cost of three bus trips at two dollars per trip. The expression `3 * 2` gives the correct result, but someone reading it may not know what either number represents. Naming the quantities makes both their purpose and the calculation clearer.

```python
trips = 3
fare = 2
cost = trips * fare
print(cost)
```

The program prints `6`. If the fare changes, we can change one assignment rather than search for every occurrence of the number. Variables also help us retain intermediate results during longer calculations.

## Concept

### Names, objects and bindings

Consider the statement `fare = 2`. Python evaluates the value on the right and binds the name `fare` to the resulting integer object. A binding is the association between a name and an object. When Python later evaluates the expression `fare`, it finds the object associated with that name.

```python
fare = 2
print(fare)
fare = 3
print(fare)
```

The first `print()` displays `2`; the second displays `3`. The second assignment replaces the earlier binding. It does not turn the integer object representing 2 into the integer object representing 3.

### Tracing bindings

Two names may refer to the same object. Consider the following program:

```python
fare = 2
old_fare = fare
fare = 3
print(fare, old_fare)
```

We can trace the state after each assignment:

| Statement executed | `fare` | `old_fare` |
|---|---:|---:|
| `fare = 2` | 2 | not defined |
| `old_fare = fare` | 2 | 2 |
| `fare = 3` | 3 | 2 |

The program prints `3 2`. Assignment does not establish a permanent link between names. For these integer values, changing which object one name refers to does not change the other binding.

A trace table is a useful way to record the state of a program without assuming anything about its physical memory addresses. Later, [objects and references](objects-and-references.md) develops this mental model further for objects that can be modified.

### Rebinding versus mutation

Changing a name's binding is different from changing the object itself. An integer cannot be altered in place, whereas a list (a collection of items) can be modified.

In the first example, the two names initially refer to the same integer. Assigning a different integer to `x` changes only its binding.

```python
x = 10
y = x
x = 20
print(x, y)  # 20 10
```

In the second example, both names refer to the same list. The list's `append()` operation adds an item to that list without changing either binding.

```python
x = [10]
y = x
x.append(20)
print(x, y)  # [10, 20] [10, 20]
```

![Two comparisons of name bindings before and after an operation. Rebinding x to 20 leaves y referring to 10. Mutating the shared list from [10] to [10, 20] leaves both x and y referring to that same list.](../../../assets/diagrams/rebinding-and-mutation.svg)

Arrows represent logical name-to-object bindings, not physical memory addresses. For the first example, the binding changes; for the second, the shared object's contents change. A list is introduced here only to illustrate the contrast. We revisit these relationships in [mutability and immutability](mutability-and-immutability.md) and [copying and aliasing](copying-and-aliasing.md).

### Names and types

Objects have types. A variable name is not restricted to one type: it can later be rebound to an object of another type. For clarity, however, it is generally helpful to give each name a consistent meaning within a program. A name like `temperature` should not suddenly represent a person's name.

## Implementation

The most common way to bind a name is an [assignment statement](../../operations/expressions-and-statements/assignment.md):

```python
student_count = 24
room = "Lab A"
print(student_count)
print(room)
```

Here, `student_count` refers to an integer and `room` refers to a string. Each assignment begins with a name, followed by `=` and an expression. Python evaluates the expression first, then binds the name to its result.

For beginner-friendly names, use letters, digits and underscores, with a letter or underscore at the start. Names are case-sensitive. Python also reserves some words, such as `if` and `for`, as keywords; these cannot be used as variable names. Use descriptive lowercase names with underscores between words, such as `student_count`, instead of cryptic names.

## Examples

### Updating a quantity

```python
remaining = 10
remaining = remaining - 3
print(remaining)
```

The expression on the right uses the current value, 10, to calculate 7. Python then rebinds `remaining` to that new result. The program prints `7`.

### Recording household expenses

```python
food = 12
transport = 4
total = food + transport
print(total)
food = 15
print(total)
total = food + transport
print(total)
```

The output is:

```text
16
16
19
```

A calculated result is not a spreadsheet formula that automatically updates when another variable changes. The second `print(total)` still displays 16 because changing `food` did not recalculate the expression. We explicitly evaluate it again to obtain 19.

## Common mistakes

- **Using a name before it is defined:** attempting to read an unbound name raises `NameError`. Assign a value before using it.
- **Treating differently capitalised names as identical:** `Fare` and `fare` are different names. Use consistent spelling and case.
- **Assuming assignment means mathematical equality:** the statement `remaining = remaining - 3` updates a binding; it is not a claim that a number equals itself minus three.
- **Confusing rebinding and mutation:** assigning a new object to one name does not change another name's binding; mutating a shared object can affect what both names observe.
- **Expecting dependent results to update automatically:** if an input changes, explicitly recalculate any result that depends on it.

## Practice

### Predict — Changing a binding

Before running, trace the values of `x` and `y` after each assignment. What do you expect the output to be? Why does updating `x` not update `y`?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%204%0Ay%20%3D%20x%0Ax%20%3D%209%0Aprint(x%2C%20y)
:width: 100%
:title: Predict — Changing a binding
:::

:::{admonition} Hint
:class: dropdown
Track each name separately. Which name appears on the left of the third assignment?
:::

:::{admonition} Solution / self-check
:class: dropdown
The output is `9 4`. Initially both names refer to 4. The third assignment rebinds only `x`, leaving `y` unchanged.
:::

### Modify — Recalculate a cost

The program should print the total cost for three trips, then for five trips, at two dollars per trip. It currently prints the same total twice. Explain why, then add one assignment to correct it.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=trips%20%3D%203%0Afare%20%3D%202%0Acost%20%3D%20trips%20*%20fare%0Aprint(cost)%0Atrips%20%3D%205%0Aprint(cost)
:width: 100%
:title: Modify — Recalculate a cost
:::

:::{admonition} Hint
:class: dropdown
Which calculated name still holds the previous result? When should you recompute it?
:::

:::{admonition} Solution / self-check
:class: dropdown
The expected output is 6 and 10 on separate lines. Insert `cost = trips * fare` immediately after `trips = 5`.
:::

### Create — A reading log

You have read 18 pages today and 12 yesterday. Write a program that stores these counts in separate, descriptive variables and prints the total. Then update today's count to 22, recalculate and print the new total.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Define%20the%20page%20counts%20and%20calculate%20the%20total%0A
:width: 100%
:title: Create — A reading log
:::

:::{admonition} Hint
:class: dropdown
Choose names that describe the two input quantities and the calculated result. Recalculate after today's count changes.
:::

:::{admonition} Solution / self-check
:class: dropdown
The expected output is 30 and 34 on separate lines. One solution:

```python
today = 18
yesterday = 12
total_pages = today + yesterday
print(total_pages)
today = 22
total_pages = today + yesterday
print(total_pages)
```
:::

## Related topics

- [Values and literals](../values-and-data-types/values-and-literals.md)
- [Objects and references](objects-and-references.md)
- [Assignment](../../operations/expressions-and-statements/assignment.md)
- [Arithmetic operations](../../operations/expressions-and-statements/arithmetic-operations.md)
