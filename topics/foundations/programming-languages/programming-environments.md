# Programming environments

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Python](python.md)

## Overview

A programming environment combines tools for editing, executing and inspecting code.

## Motivation

An editor alone can save your program, while an interpreter executes it. An integrated tool may provide both.

## Concept

### Python

Python is a programming language: a set of rules for expressing computations. The source code is text and can be written in many editors. Python is not itself an editor, a console or a notebook. See [Python](python.md) for the language's basic conventions.

### Python interpreter

The interpreter is the software that executes Python instructions. CPython, the standard implementation, is one example. You can use an interpreter through a shell, an IDE or a terminal. An IDE can be installed separately from the interpreter, and two IDEs can use different Python versions. Use `import sys` followed by `print(sys.version)` to inspect the interpreter actually running your code. See [Program execution](../computing-fundamentals/program-execution.md) for how source code is processed.

### Python script

A script is a saved source-code file, usually with the extension `.py`. Running a script means executing its code as a program. Ordinary top-level statements execute in order unless control flow changes execution. A script can be run from an editor or from a system terminal using a command such as `python3 hello.py` (or `python hello.py`, depending on your installation). A script should include the definitions and imports it needs.

### Python shell (interactive mode)

The standard Python shell reads a statement or block, executes it, and waits for another command. This is called a read–eval–print loop (REPL). Its usual prompt is `>>>`. Expressions can be displayed automatically, and names defined earlier remain available in the current session until removed or the interpreter exits.

```text
>>> distance = 10
>>> distance * 2
20
```

The prompt is not part of the Python code. An operating-system terminal is different: it accepts system commands and can launch the Python shell or run scripts.

### IPython

IPython is an enhanced interactive Python shell, not a different programming language. It typically displays prompts such as `In [1]:` and offers command history, completion and inspection features. It is useful for quick calculations, testing small pieces of code, and exploring data. Like the ordinary Python shell, it can retain names and other state between commands. IPython is also commonly used through a kernel, a process that executes code on behalf of an interface.

### Integrated development environment (IDE)

An IDE combines a source editor with facilities for running, inspecting and debugging programs. IDLE, Thonny, Spyder and VS Code configured for Python are examples. An IDE may run a complete saved script, execute a selected block or open an interactive console. Spyder, for example, edits ordinary `.py` files even when its integrated console uses IPython. Running a complete file inside an existing console is not necessarily the same as launching a fresh interpreter.

### Notebook

A computational notebook combines text with executable code cells and displayed results. Jupyter notebooks usually use the `.ipynb` format. Cells can be executed individually in different orders; variables can persist in the kernel after a cell is edited or removed. Notebooks support exploration and explanation, but a reproducible notebook should also work when its kernel is restarted and all cells are run in order.

### Browser-based programming environments

A browser-based editor can execute Python through a browser runtime such as Pyodide. This reduces installation effort but does not guarantee access to native graphical windows or every local library. Code that relies on local files or native interfaces may behave differently from code running in a desktop interpreter. CodingBase's embedded editor creates a fresh global namespace on each run (module state may persist until reset) and currently does not support interactive `input()` prompts. For examples using `input()`, replace the prompt with a fixed string, or run the original program in a local terminal or Python console.

### Multiple Python installations and environments

A computer may have several Python installations at the same time, on Windows, macOS or Linux. For example, one Python executable might be provided by a desktop IDE, another by Python.org, and another by an environment manager. These may have different Python versions, installed libraries and configurations. Even two installations of the same Python version need not be the same environment.

When you run a script in an IDE, its selected interpreter executes the code. When you enter `python` or `python3` in a system terminal, the operating system's command lookup (including its PATH, the list of directories searched for executable programs) determines which command runs. On Windows, the Python launcher or install manager may also select a version using `py`. Installing an IDE does not necessarily make its bundled interpreter available through these commands.

To examine the interpreter actually running your program, run these statements in an IDE's Python console or save them in a script:

```python
import sys

print(sys.version)
print(sys.executable)
```

The first output gives the Python version; the second gives the executable's path. Compare both outputs from the IDE and the system terminal. For example, these are commands to enter in the **system terminal**, not the Python console:

| Operating system | Typical command |
|---|---|
| Windows | `py -c "import sys; print(sys.version); print(sys.executable)"` |
| macOS / Linux | `python3 -c "import sys; print(sys.version); print(sys.executable)"` |

On Windows, `python` may also work and `py --list` can list registered versions if the launcher supports it. On macOS or Linux, `command -v python3` shows how the shell resolves that command. The commands are examples; availability depends on what has been installed.

An IDE can be configured to use a different local interpreter. For example, Spyder's **Preferences > Python interpreter** allows selection of an executable. Follow the IDE's instructions for any required compatible kernel package and restart its kernel. Re-run the diagnostic code to verify the change. Do not remove other Python installations just because their versions differ.

Different executable paths are not automatically an error. The same standard-language program often works on both interpreters. However, a library available in one environment may be absent from another, or a native graphical dependency such as Tk may differ. When troubleshooting, identify the active interpreter before installing anything.

### Comparing execution modes

| Mode | Source | State between runs | Typical use |
|---|---|---|---|
| Python or IPython shell | Commands entered interactively | Retained in the session | Quick experiments |
| Script in a new interpreter | Saved .py file | Starts with a fresh process | Reusable programs and clean tests |
| Script in an existing IDE console | Saved .py file | Depends on run settings | Development and inspection |
| Notebook | Saved cells and text | Retained in the kernel | Exploration and explanation |

Clearing variables removes name bindings from a namespace; imported modules and other interpreter state can persist. Restarting the kernel or running a script in a new interpreter provides stronger isolation. See [Variables](../../representation/variables-and-objects/variables.md) for how names refer to objects.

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

Do not assume variables from an earlier interactive session exist in a newly started program. Save source separately from output. A bare expression can display a result in a shell but is not normally visible when a script runs; use `print()` when the program should produce text output. Do not confuse an IDE's version with its interpreter's version.

### Example: state-dependent code

Suppose an interactive session already contains `score = 100`. A script containing only `print(score)` can appear to work in that session, yet produces a `NameError` in a fresh interpreter. A self-contained script defines `score` before using it:

```python
score = 100
print(score)
```

Expected output: `100`.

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

### Predict — Interactive versus script execution

Predict what happens when you enter `2 + 3` in an interactive console and when you run a saved script containing only that expression. How would you make the script display the value explicitly?

:::{admonition} Self-check
:class: dropdown
The console normally displays 5 automatically. A script normally produces no visible output for the bare expression. Use `print(2 + 3)` to display 5 in either mode.
:::

## Related topics

- [Python](python.md)
- [Program execution](../computing-fundamentals/program-execution.md)
- [Debugging](../../problem-solving/testing-and-debugging/debugging.md)

## Further reading

- [Using the Python interpreter](https://docs.python.org/3/tutorial/interpreter.html)
- [Introducing IPython](https://ipython.readthedocs.io/en/stable/interactive/tutorial.html)
- [Spyder editor documentation](https://docs.spyder-ide.org/current/panes/editor.html)
- [Python on Windows](https://docs.python.org/3/using/windows.html)
- [Spyder FAQ: selecting an interpreter](https://docs.spyder-ide.org/current/en/faq.html)
