"""Run: python3 -m unittest discover -s <skill>/tests -p 'test_*.py'."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "check_placeholders.py"

class PlaceholderChecks(unittest.TestCase):
    def run_check(self, *files):
        return subprocess.run(
            [sys.executable, str(SCRIPT), *map(str, files)],
            capture_output=True, text=True,
        )

    def test_filled_output_and_ordinary_braces_pass(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "output.txt"
            output.write_text("Name: receipt\nExample: {{value}}\n", encoding="utf-8")
            result = self.run_check(output)
            self.assertEqual(result.returncode, 0, result.stderr)

    def test_required_marker_fails_with_file_and_line(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "output.txt"
            output.write_text("Title\n{{REQUIRED: audience}}\n", encoding="utf-8")
            result = self.run_check(output)
            self.assertEqual(result.returncode, 1)
            self.assertIn(f"{output}:2:", result.stderr)

    def test_incomplete_required_marker_fails(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "output.txt"
            output.write_text("{{REQUIRED: unfinished", encoding="utf-8")
            self.assertEqual(self.run_check(output).returncode, 1)

    def test_missing_file_fails(self):
        with tempfile.TemporaryDirectory() as directory:
            result = self.run_check(Path(directory) / "missing.txt")
            self.assertEqual(result.returncode, 1)
            self.assertIn("cannot read UTF-8 text", result.stderr)

    def test_invalid_utf8_fails(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "output.txt"
            output.write_bytes(b"\xff")
            result = self.run_check(output)
            self.assertEqual(result.returncode, 1)
            self.assertIn("cannot read UTF-8 text", result.stderr)

    def test_reports_failures_across_all_files(self):
        with tempfile.TemporaryDirectory() as directory:
            files = [Path(directory) / name for name in ("a.txt", "b.txt")]
            for output in files:
                output.write_text("{{REQUIRED: value}}", encoding="utf-8")
            result = self.run_check(*files)
            self.assertEqual(result.returncode, 1)
            for output in files:
                self.assertIn(str(output), result.stderr)

    def test_requires_explicit_output_paths(self):
        self.assertEqual(self.run_check().returncode, 2)

if __name__ == "__main__":
    unittest.main()
