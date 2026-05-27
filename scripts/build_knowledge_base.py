import os
import re
from pathlib import Path
from collections import defaultdict
from typing import Tuple

# Configuration
SOURCE_DIR = Path(r"E:\SRT_data\服务器存档\识别结果")
OUTPUT_DIR = Path(r"d:\opencouplet\public\data\knowledge")

# Books to process, identified by filename prefix pattern
BOOK_PATTERNS = [
    "中国名胜古迹新楹联选萃",
    "中华对联鉴赏",
    "苏州园林匾额楹联鉴赏",
    "明清名家楹联书法集粹",
]


def extract_page_start(filename: str) -> int:
    """Extract starting page number from filename like '..._pages_1-20.txt'"""
    m = re.search(r"_pages_(\d+)-(\d+)\.txt$", filename)
    if m:
        return int(m.group(1))
    return 0


def is_garbage_line(line: str) -> bool:
    """Check if a line is OCR/HTML garbage that should be removed."""
    stripped = line.strip()

    if not stripped:
        return False  # keep empty lines, we compress later

    # HTML table garbage
    if re.search(r"<table>|<tr>|<td>|</table>|</tr>|</td>", stripped):
        return True
    if re.match(r"^(None\s*)+$", stripped):
        return True

    # Page markers
    if re.match(r"^=== 第 \d+ 页 ===$", stripped):
        return True

    # Lines that are purely repeated book title headers (3+ consecutive same chars)
    # e.g. "中国名胜古迹新楹联选萃" repeated many times
    if stripped in BOOK_PATTERNS:
        return True

    # OCR artifact: "新楹联送萃" is a misrecognition of "新楹联选萃"
    if stripped == "新楹联送萃":
        return True

    # Repeated "中国名胜古迹" spam (封面 OCR 噪音)
    if stripped == "中国名胜古迹" or stripped == "中国名胜古迹 ":
        return True

    # Lines that are just "None" (OCR table recognition failure)
    if stripped == "None":
        return True

    return False


def clean_text(text: str) -> str:
    """Clean OCR text: remove garbage, compress blank lines, fix common errors."""
    lines = text.split("\n")
    cleaned = []

    for line in lines:
        if not is_garbage_line(line):
            cleaned.append(line.rstrip())

    # Compress consecutive blank lines to max 1
    result = []
    prev_blank = False
    for line in cleaned:
        is_blank = (line == "" or line.isspace())
        if is_blank:
            if not prev_blank:
                result.append("")
            prev_blank = True
        else:
            result.append(line)
            prev_blank = False

    # Remove leading/trailing blank lines
    while result and result[0] == "":
        result.pop(0)
    while result and result[-1] == "":
        result.pop(-1)

    return "\n".join(result)


def merge_and_clean(book_pattern: str, source_dir: Path) -> Tuple[str, int, int]:
    """Merge all files matching book_pattern, clean, and return (text, total_pages, total_chars)."""
    # Collect matching files
    files = []
    for f in source_dir.iterdir():
        if f.is_file() and f.suffix == ".txt" and f.name.startswith(book_pattern):
            files.append(f)

    if not files:
        print(f"  WARNING: No files found for: {book_pattern}")
        return "", 0, 0

    # Sort by page number
    files.sort(key=lambda f: extract_page_start(f.name))

    # Read and merge
    merged_parts = []
    total_pages = 0
    for f in files:
        try:
            content = f.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            try:
                content = f.read_text(encoding="gbk")
            except UnicodeDecodeError:
                content = f.read_text(encoding="utf-8", errors="replace")

        # Count pages in this chunk
        pages_in_chunk = len(re.findall(r"^=== 第 \d+ 页 ===$", content, re.MULTILINE))
        total_pages += pages_in_chunk
        merged_parts.append(content)

    full_text = "\n".join(merged_parts)
    cleaned = clean_text(full_text)
    return cleaned, total_pages, len(cleaned)


def main():
    print("=" * 60)
    print("OpenCouplet 知识库构建脚本")
    print("=" * 60)

    if not SOURCE_DIR.exists():
        print(f"\n[X] Source dir not found: {SOURCE_DIR}")
        return

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"\nSource: {SOURCE_DIR}")
    print(f"Output: {OUTPUT_DIR}\n")

    for pattern in BOOK_PATTERNS:
        print(f"Processing: {pattern}")
        text, pages, chars = merge_and_clean(pattern, SOURCE_DIR)

        if not text:
            continue

        output_path = OUTPUT_DIR / f"{pattern}.txt"
        output_path.write_text(text, encoding="utf-8")
        print(f"   OK  {pages} pages -> {chars:,} chars -> {output_path.name}")

    # Summary
    print("\n" + "=" * 60)
    print("Done! Output files:")
    for f in sorted(OUTPUT_DIR.iterdir()):
        size_kb = f.stat().st_size / 1024
        print(f"  {f.name} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
