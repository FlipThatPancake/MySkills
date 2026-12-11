"""Reject unresolved {{REQUIRED: ...}} fields in generated text files.

Python 3 standard library only; no files are changed.
Usage: python3 check_placeholders.py OUTPUT [OUTPUT ...]
Checks only this explicit marker convention, not factual accuracy or structure.
"""
import argparse
import sys
from pathlib import Path

def check(paths):
    errors = []
    for path in paths:
        try:
            content = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as error:
            errors.append(f"{path}: cannot read UTF-8 text: {error}")
            continue
        for number, line in enumerate(content.splitlines(), 1):
            if "{{REQUIRED:" in line:
                errors.append(f"{path}:{number}: unresolved required field")
    return errors

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("outputs", nargs="+", type=Path)
    args = parser.parse_args(argv)
    errors = check(args.outputs)
    for error in errors:
        print(error, file=sys.stderr)
    if errors:
        return 1
    print(f"PASS: no required-field markers in {len(args.outputs)} file(s)")
    return 0

if __name__ == "__main__":
    sys.exit(main())
