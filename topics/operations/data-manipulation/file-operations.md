# File operations

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Files](../../representation/persistent-data/files.md), [Text files](../../representation/persistent-data/text-files.md).

## Overview

File operations allow programs to read existing data, write output and append new information. The mode determines the possible operation and its effects.

## Motivation

A program may accept raw observations and save a calculated summary without altering the source file.

## Concept

Use `open(path, mode, encoding=...)` inside a `with` block. Modes include `r` (read, normally requires the file to exist), `w` (write, creates or truncates), `a` (append, creates if needed), and `x` (exclusive creation, fails if it exists). Binary modes use `b` and do not take a text encoding. The `write` method takes a string in text mode and does not automatically add a newline. Distinguish paths and open file objects.

## Implementation

```python
from tempfile import TemporaryDirectory
from pathlib import Path

with TemporaryDirectory() as directory:
    path = Path(directory) / "measurements.txt"
    with open(path, "w", encoding="utf-8") as f:
        f.write("10\n20\n")
    with open(path, "a", encoding="utf-8") as f:
        f.write("30\n")
    with open(path, "r", encoding="utf-8") as f:
        total = 0
        for line in f:
            total += int(line.strip())
    print(total)
```

Expected output:

```text
60
```

## Examples

The first operation produces the initial input fixture; append adds another line; read processes all three lines. For a real workflow, use separate input and output paths to avoid accidental overwrites. Missing paths may raise FileNotFoundError; invalid numeric data may raise ValueError. Handle these according to the task's requirements.

## Common mistakes

Never use w as a read mode: it can erase existing content. A closed handle cannot be read; place operations within the appropriate with block.

## Practice

### Predict — Apply the concept

What would the total be if the second open operation used w instead of a? Test only with a temporary fixture.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=from%20pathlib%20import%20Path%0Afrom%20tempfile%20import%20TemporaryDirectory%0Awith%20TemporaryDirectory()%20as%20d%3A%0A%20%20%20%20p%20%3D%20Path(d)%20%2F%20%22data.txt%22%0A%20%20%20%20p.write_text(%2210%5Cn20%5Cn%22%2C%20encoding%3D%22utf-8%22)%0A%20%20%20%20with%20open(p%2C%20%22w%22%2C%20encoding%3D%22utf-8%22)%20as%20f%3A%0A%20%20%20%20%20%20%20%20f.write(%2230%5Cn%22)%0A%20%20%20%20print(p.read_text(encoding%3D%22utf-8%22).strip())
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Mode w truncates before writing.
:::

:::{admonition} Solution / self-check
:class: dropdown
30; the earlier data are replaced.
:::

## Related topics

- [CSV files](../../representation/persistent-data/csv-files.md)
- [Programming errors](../../problem-solving/testing-and-debugging/programming-errors.md)
- [Input and output](input-and-output.md)
