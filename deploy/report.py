"""Private daily report. Run on the server with python3 current/report.py."""
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
import argparse
import json

parser = argparse.ArgumentParser()
parser.add_argument("--days", type=int, default=30, choices=range(1, 367), metavar="1-366")
parser.add_argument("--json", action="store_true")
args = parser.parse_args()
today = datetime.now(timezone.utc).date()
folder = Path(__file__).resolve().parents[2] / "counts"
days = {}
counts = Counter()
for offset in reversed(range(args.days)):
    date = (today - timedelta(days=offset)).isoformat()
    file = folder / f"{date}.log"
    daily = Counter()
    if file.is_file():
        with file.open(encoding="ascii") as stream:
            daily.update(line.strip() for line in stream if line.strip())
    days[date] = sum(total for k, total in daily.items() if k.startswith("page-"))
    counts.update(daily)

def group(prefix):
    return {key[len(prefix):]: total for key, total in counts.most_common() if key.startswith(prefix)}

summary = dict(pageViews=sum(days.values()), daily=days, sources=group("page-"),
               projectViews=group("read-"), outboundClicks=group("click-"))
if args.json:
    print(json.dumps(summary))
else:
    print(f"Portfolio   /   {next(iter(days))} through {today} UTC")
    print(f"Page views   {summary['pageViews']}")
    for label, group_name in [("Traffic sources", "sources"), ("Project views", "projectViews"),
                              ("Outbound clicks", "outboundClicks"), ("Days with views", "daily")]:
        print("\n" + label)
        for key, value in summary[group_name].items():
            if value:
                print(f"  {key:24} {value:6}")
