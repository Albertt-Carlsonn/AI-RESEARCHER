from pathlib import Path
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / ".env", override=True)
REPORTS = ROOT / "reports"
REPORTS.mkdir(exist_ok=True)
