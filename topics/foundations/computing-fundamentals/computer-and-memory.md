# Computer and memory

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computation](../computational-thinking/computation.md).

## Overview

A computer executes instructions by processing information represented in electronic storage. This reading distinguishes the processor, working memory and persistent storage from the logical objects used by programs.

## Motivation

When a Python program calculates a result, it uses both instructions and data. Understanding the distinction between hardware and the program's abstract state prevents misleading assumptions about variables.

## Concept

A processor executes machine instructions. Main memory (RAM) provides working storage for instructions and data while programs run; it is generally volatile. Persistent storage, such as a solid-state drive, retains saved files across ordinary shutdowns. The operating system manages processes, memory and access to devices. Python's runtime manages objects and provides a logical model of name binding, rather than requiring beginners to assign physical addresses. Registers and caches help processors work with frequently accessed data; the exact placement of Python objects is an implementation detail.

## Implementation

```python
quantity = 3
price = 5
total = quantity * price
print(total)
```

Expected output:

```text
15
```

## Examples

Source text is loaded for execution; the runtime represents the input objects and intermediate result in working state; the processor executes the operations and output appears on the screen. Saving the script records the source text, not necessarily the current values of its variables.

| Component | Purpose | Example |
|---|---|---|
| Processor | Execute instructions | Arithmetic and comparisons |
| Working memory | Hold active data and instructions | Runtime objects |
| Persistent storage | Retain saved information | Source files and output data |
| Input/output devices | Exchange information | Keyboard and screen |

## Common mistakes

Do not confuse RAM capacity with persistent storage capacity. A variable is a logical binding, not a particular memory cell. A printed result is not automatically saved to a file.

## Practice

### Predict — Apply the concept

What happens to an ordinary Python variable after its process stops? What happens to code saved in a file?

:::{admonition} Hint
:class: dropdown
Distinguish runtime state from persistent storage.
:::

:::{admonition} Solution / self-check
:class: dropdown
The runtime binding normally disappears; the saved source file remains until changed or deleted.
:::

## Related topics

- [Program execution](program-execution.md)
- [Objects and references](../../representation/variables-and-objects/objects-and-references.md)
- [Files](../../representation/persistent-data/files.md)
