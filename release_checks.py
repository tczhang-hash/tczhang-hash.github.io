#!/usr/bin/env python3
"""Recalculate published aggregates and exercise a byte-range validator.

Python 3.9+, standard library only. The default run is offline. Pass --live
to request three 256-byte slices of a pinned public JavaScript file.
"""

import argparse
import hashlib
import sys
from decimal import Decimal
from http.client import HTTPException
from urllib.request import HTTPRedirectHandler, Request, build_opener


# Each run used the same 167,772,179-byte synthetic upload in local Chrome.
# Columns are observed peak overlap and elapsed milliseconds in execution order.
RUNS = ((1, "3514.75"), (4, "2031.36"), (4, "2024.71"), (1, "3516.56"))

# Outside frames per stream, camera streams, frame rows, displayed action count.
GROUPS = (
    (0, 9, 32370, 32370),
    (1, 25, 89700, 89675),
    (2, 2, 6720, 6716),
    (3, 2, 20280, 20274),
    (30, 2, 16350, 16290),
)

URL = "https://tczhang-hash.github.io/benchmark.js"
FILE_SIZE = 23096
SLICE_SIZE = 256
SLICES = (
    (0, "28a2024ca9758996ea1cddf0688808ec4c3c5a307893db357572e0206c3f0830"),
    (11420, "4b565110b51769eaa0874cab2f595bfbc37cd71f79b7deb59860065ba65084e4"),
    (22840, "bc90833682959df87e1fb21c03cf9e96b4d784d3a4df640a420ba517070b153a"),
)


class CheckError(Exception):
    """An observed value disagreed with a published value or test invariant."""


def check_upload() -> None:
    if tuple(overlap for overlap, _ in RUNS) != (1, 4, 4, 1):
        raise CheckError("Expected peak overlap of 1, 4, 4, 1 in ABBA order")
    a1, b1, b2, a2 = (Decimal(ms) for _, ms in RUNS)
    mean_a, mean_b = (a1 + a2) / 2, (b1 + b2) / 2
    reduction = 100 * (mean_a - mean_b) / mean_a
    if round(reduction, 2) != Decimal("42.31"):
        raise CheckError(f"Unexpected elapsed-time reduction of {reduction:.2f}%")
    print(f"PASS  Local Chrome upload (167,772,179 bytes, ABBA)  "
          f"{mean_a} ms to {mean_b} ms  |  {reduction:.2f}% less mean elapsed time")


def check_frames() -> None:
    streams = rows = outside = actions = 0
    for per_stream, count, group_rows, displayed in GROUPS:
        excluded = per_stream * count
        if displayed + excluded != group_rows:
            raise CheckError(f"Row mismatch in group with {per_stream} outside frames per stream")
        streams += count
        rows += group_rows
        outside += excluded
        actions += displayed
    if (streams, rows, outside, actions) != (40, 165420, 95, 165325):
        raise CheckError(f"Unexpected totals for streams, rows, outside, actions: "
                         f"{streams}, {rows}, {outside}, {actions}")

    # The earlier action ends at the transition, the next one starts there.
    # Use integer arithmetic to round each positive timestamp to the nearest µs.
    frame_ns, transition_ns = 1_000_200, 1_000_400
    frame_us, transition_us = (frame_ns + 500) // 1000, (transition_ns + 500) // 1000
    if not (frame_ns < transition_ns and frame_us == transition_us):
        raise CheckError("Synthetic half-open boundary example did not change labels")
    print(f"PASS  {streams} camera streams  |  {rows:,} rows = "
          f"{actions:,} action + {outside} outside")
    print(f"      Synthetic [start, end) boundary  |  {frame_ns} < {transition_ns} ns "
          f"(earlier action), both round to {frame_us} µs (next action)")


def validate_slice(start: int, digest: str, status: int, content_range: str, body: bytes) -> None:
    end = start + SLICE_SIZE - 1
    expected = f"bytes {start}-{end}/{FILE_SIZE}"
    if status != 206:
        raise CheckError(f"HTTP {status}, expected 206 for {expected}")
    if content_range != expected:
        raise CheckError(f"Content-Range {content_range!r}, expected {expected!r}")
    if len(body) != SLICE_SIZE:
        raise CheckError(f"Expected {SLICE_SIZE} bytes for {expected}, read {len(body)}")
    if hashlib.sha256(body).hexdigest() != digest:
        raise CheckError(f"SHA-256 mismatch for {expected}")


def check_validator() -> None:
    # Known synthetic payload, independent of the live file and its digests.
    body = bytes(range(256))
    digest = "40aff2e9d2d8922e47afd4648e6967497158785fbd1da870e7110266bf944880"
    header = "bytes 11420-11675/23096"
    validate_slice(11420, digest, 206, header, body)
    bad_responses = (
        ("ignored range", 200, header, body),
        ("missing header", 206, "", body),
        ("shifted range", 206, "bytes 11421-11676/23096", body),
        ("wrong file size", 206, "bytes 11420-11675/23097", body),
        ("short body", 206, header, body[:-1]),
        ("long body", 206, header, body + b"x"),
        ("one flipped bit", 206, header, b"\x01" + body[1:]),
    )
    for name, status, content_range, payload in bad_responses:
        try:
            validate_slice(11420, digest, status, content_range, payload)
        except CheckError:
            continue
        raise CheckError(f"Validator accepted a bad response ({name})")
    print(f"PASS  Offline range validator  |  1 valid response accepted, "
          f"{len(bad_responses)} invalid responses rejected")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise CheckError(f"Refused HTTP {code} redirect from the pinned URL")


def check_live() -> None:
    opener = build_opener(NoRedirect())
    for start, digest in SLICES:
        end = start + SLICE_SIZE - 1
        request = Request(URL, headers={
            "Range": f"bytes={start}-{end}",
            "Accept-Encoding": "identity",
        })
        with opener.open(request, timeout=15) as response:
            # One extra byte detects an overlong body without reading the full file.
            validate_slice(start, digest, response.status,
                           response.headers.get("Content-Range", ""),
                           response.read(SLICE_SIZE + 1))
        print(f"PASS  Live bytes {start}-{end}/{FILE_SIZE}  |  HTTP 206, "
              f"{SLICE_SIZE} bytes, SHA-256 matched")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true", help=f"also verify three ranges at {URL}")
    args = parser.parse_args()
    try:
        check_upload()
        check_frames()
        check_validator()
        if args.live:
            check_live()
        else:
            print("SKIP  Live requests disabled. Use --live to check the public file.")
    except (CheckError, OSError, HTTPException) as error:
        print(f"FAIL  {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
