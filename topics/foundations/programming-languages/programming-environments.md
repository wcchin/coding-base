# Programming environments

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Python](python.md)

## Overview

A programming environment combines tools for editing, executing and inspecting code.

## Motivation

An editor alone can save your program, while an interpreter executes it. An integrated tool may provide both.

## Concept

A script is a source file, often with a .py extension. A REPL evaluates statements interactively and can retain state between commands. A browser-based editor may execute code in a sandbox such as Pyodide. A terminal can launch a locally installed interpreter using python3 filename.py. In notebooks, execution order matters; restarting the kernel and running from the start verifies reproducibility.

## Implementation

```python
name = "CodingBase"
print(name)
```

Expected output:

```text
CodingBase
```

## Examples

In a fresh editor, run this snippet and inspect the output. A local script saved as hello.py can be run with python3 hello.py (if installed). Do not type shell commands into the Python prompt. The same code can run in a browser without a local installation.

## Common mistakes

Do not assume variables from an earlier interactive session exist in a newly started program. Save source separately from output.

## Practice

### Modify — Apply the concept

Run the program, change the name and run again. Reset the environment and verify it still works.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=name%20%3D%20%22CodingBase%22%0Aprint(name)
:width: 100%
:title: Modify — Programming environments
:::

:::{admonition} Hint
:class: dropdown
The string literal is the input to the assignment.
:::

:::{admonition} Solution / self-check
:class: dropdown
Prints the new name after assignment. Resetting does not change the behavior of the complete script.
:::

## Related topics

- [Program execution](../computing-fundamentals/program-execution.md)
- [Debugging](../../problem-solving/testing-and-debugging/debugging.md)
