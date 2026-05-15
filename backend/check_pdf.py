import glob
import os
from pypdf import PdfReader

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
pdf_files = glob.glob(os.path.join(DATA_DIR, "*.pdf"))

if not pdf_files:
    print("No PDF found")
else:
    pdf_path = pdf_files[0]
    print(f"Checking: {pdf_path}")
    reader = PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    
    print(f"Extracted {len(text)} characters.")
    print("Preview:")
    print(text[:500])
