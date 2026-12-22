# Files

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Strings](../values-and-data-types/strings.md), [Programming environments](../../foundations/programming-languages/programming-environments.md).

## Overview

A file is a named unit of persistent data that can outlast a running program. Programs use files to store inputs, results and other information.

## Motivation

Variables are held in execution state; when a script stops they generally disappear. Files make it possible to reuse information across runs.

## Concept

A filesystem organises files by paths. A relative path is interpreted relative to the current working directory; an absolute path starts from a particular filesystem root. Text files contain bytes interpreted using a character encoding, while binary files are handled as bytes. Python can open a file with a mode such as `r`, `w`, `a` or `rb`. Close a file after use; the `with` statement provides automatic closing. File permissions, missing paths and storage environments may limit operations.

## Implementation

```python
from tempfile import TemporaryDirectory
from pathlib import Path

with TemporaryDirectory() as directory:
    path = Path(directory) / "note.txt"
    path.write_text("Park\n", encoding="utf-8")
    print(path.name)
    print(path.exists())
    print(path.read_text(encoding="utf-8").strip())
```

Expected output:

```text
note.txt
True
Park
```

## Examples

The example creates a temporary directory, writes a reproducible small fixture, reads it back, and removes the temporary folder when finished. In normal use a file saved outside a temporary directory can persist after the script. A browser-based Python environment may use a virtual filesystem whose contents disappear when reset.

## Common mistakes

A path is not the content of the file. Do not assume files created inside a browser are on your laptop's ordinary filesystem. Writing to an existing file with mode w truncates it.

## Practice

### Predict — Apply the concept

Would a file written to a normally writable local folder remain after program exit? What happens to the temporary fixture above?

:::{admonition} Hint
:class: dropdown
Separate ordinary persistent storage from the lifetime of the temporary directory.
:::

:::{admonition} Solution / self-check
:class: dropdown
A normal saved file typically remains until removed. The temporary directory and fixture are cleaned up on exit.
:::

## Related topics

- [Text files](text-files.md)
- [File operations](../../operations/data-manipulation/file-operations.md)
- [CSV files](csv-files.md)
