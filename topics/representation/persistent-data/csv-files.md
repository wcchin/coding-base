# CSV files

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Text files](text-files.md), [Structured records](structured-records.md).

## Overview

CSV (comma-separated values) is a common tabular text format. A CSV reader interprets fields, rows and quoting rules.

## Motivation

CSV is useful for exchanging sensor readings, survey records and other table-shaped data.

## Concept

A row contains fields, often with a header row naming columns. Proper CSV handling respects quoted fields that contain separators, quotes or newlines; splitting text by commas is not sufficient in general. Python's standard csv module provides reader and DictReader for reading, and writer or DictWriter for writing. CSV fields normally arrive as strings, so convert numeric fields explicitly. Open files with newline='' and the expected encoding when using csv.

## Implementation

```python
import csv
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    path = Path(directory) / "stations.csv"
    path.write_text('id,temperature\n"Park, East",29\nLibrary,31\n', encoding="utf-8")
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            print(row["id"], int(row["temperature"]))
```

Expected output:

```text
Park, East 29
Library 31
```

## Examples

| id | temperature (°C) |
|---|---:|
| Park, East | 29 |
| Library | 31 |

DictReader uses the first row as field names. The comma in the quoted identifier belongs to the label and is not a field separator. Missing or malformed values should be addressed according to the schema.

## Common mistakes

A CSV file is not automatically a database or spreadsheet. Avoid converting IDs with leading zeros to integers unless the schema calls for a number.

## Practice

### Modify — Apply the concept

Sum the temperature column from this two-row fixture.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=import%20csv%0Afrom%20io%20import%20StringIO%0Af%20%3D%20StringIO(%22id%2Ctemperature%5CnA%2C29%5CnB%2C31%5Cn%22)%0Atotal%20%3D%200%0Afor%20row%20in%20csv.DictReader(f)%3A%0A%20%20%20%20%23%20Add%20the%20numeric%20temperature%0A%20%20%20%20pass%0Aprint(total)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Convert each field with int before adding.
:::

:::{admonition} Solution / self-check
:class: dropdown
60.
:::

## Related topics

- [Tables](../visual-representation/tables.md)
- [File operations](../../operations/data-manipulation/file-operations.md)
- [Type conversion](../values-and-data-types/type-conversion.md)
