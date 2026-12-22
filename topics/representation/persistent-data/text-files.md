# Text files

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Files](files.md), [Strings](../values-and-data-types/strings.md).

## Overview

A text file stores character data using an encoding. Python's text-mode file operations decode bytes into strings when reading and encode strings when writing.

## Motivation

Text files are useful for simple logs, labels and numerical observations that can be read by people and programs.

## Concept

A newline separates lines; not every last line must end with a newline. Explicitly specify UTF-8 when that is the expected encoding. Iterating over an open file yields lines, normally including their line-ending character(s), and avoids reading the entire file at once. `strip()` removes surrounding whitespace, whereas `rstrip('\n')` removes trailing newline characters specifically (normal text-mode newline handling translates common line endings). Use `with` to close the handle even if an exception occurs.

## Implementation

```python
from tempfile import TemporaryDirectory
from pathlib import Path

with TemporaryDirectory() as directory:
    path = Path(directory) / "places.txt"
    path.write_text("Park\nClinic\nLibrary\n", encoding="utf-8")
    with open(path, "r", encoding="utf-8") as source:
        for line in source:
            print(line.rstrip("\n"))
```

Expected output:

```text
Park
Clinic
Library
```

## Examples

The fixture contains three lines. Loop iteration retrieves one string at a time, and removing its newline before printing avoids extra blank lines. `source.read()` would return the remaining file content as one string; `readlines()` would return a list of remaining lines.

## Common mistakes

Calling `read()` consumes the remaining content from the current file position. Do not remove meaningful spaces or blank lines unless the data contract permits it.

## Practice

### Modify — Apply the concept

Count the non-empty lines, rather than printing each one.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=from%20tempfile%20import%20TemporaryDirectory%0Afrom%20pathlib%20import%20Path%0Awith%20TemporaryDirectory()%20as%20d%3A%0A%20%20%20%20path%20%3D%20Path(d)%20%2F%20%22items.txt%22%0A%20%20%20%20path.write_text(%22Park%5Cn%5CnLibrary%5Cn%22%2C%20encoding%3D%22utf-8%22)%0A%20%20%20%20count%20%3D%200%0A%20%20%20%20with%20open(path%2C%20encoding%3D%22utf-8%22)%20as%20f%3A%0A%20%20%20%20%20%20%20%20for%20line%20in%20f%3A%0A%20%20%20%20%20%20%20%20%20%20%20%20%23%20Count%20non-empty%20lines%0A%20%20%20%20%20%20%20%20%20%20%20%20pass%0A%20%20%20%20print(count)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Check whether line.strip() is non-empty, then increment.
:::

:::{admonition} Solution / self-check
:class: dropdown
2.
:::

## Related topics

- [File operations](../../operations/data-manipulation/file-operations.md)
- [String manipulation](../../operations/data-manipulation/string-manipulation.md)
