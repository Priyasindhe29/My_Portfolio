import json
import os
import glob
import re
from dotenv import load_dotenv
from pypdf import PdfReader
from sentence_transformers import SentenceTransformer

# ---------------------------------------------------------------
# Setup
# ---------------------------------------------------------------
LOG_FILE = os.path.join(os.path.dirname(__file__), "embedding.log")

def log(msg):
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(str(msg) + "\n")
    print(msg)

with open(LOG_FILE, "w", encoding="utf-8") as f:
    f.write("Starting SEMANTIC embedding process...\n")

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
ENV_PATH = os.path.join(os.path.dirname(__file__), ".env")
load_dotenv(ENV_PATH)

VECTOR_STORE_PATH = os.path.join(DATA_DIR, "vector_store.json")

# ---------------------------------------------------------------
# PDF Extraction
# ---------------------------------------------------------------
def get_pdf_text():
    pdf_files = glob.glob(os.path.join(DATA_DIR, "*.pdf"))
    if not pdf_files:
        log("No PDF found in data/ folder")
        return None
    pdf_path = pdf_files[0]
    log(f"Processing PDF: {pdf_path}")
    try:
        reader = PdfReader(pdf_path)
        text = ""
        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text += extracted + "\n"
        return text
    except Exception as e:
        log(f"Error reading PDF: {e}")
        return ""


# ---------------------------------------------------------------
# Smart Chunking — splits by meaningful sections/sentences
# ---------------------------------------------------------------
def smart_chunk(text, max_chars=600, overlap_sentences=1):
    """
    Split text into semantically meaningful chunks by:
    1. Splitting into sentences
    2. Grouping sentences into chunks under max_chars
    3. Adding sentence-level overlap between chunks
    """
    # Normalize whitespace
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r'[ \t]+', ' ', text)

    # Split into sentences (handles common abbreviations)
    sentence_endings = re.compile(r'(?<=[.!?])\s+(?=[A-Z])')
    raw_sentences = sentence_endings.split(text)

    # Also split on newlines as potential chunk boundaries
    sentences = []
    for raw in raw_sentences:
        parts = [p.strip() for p in raw.split('\n') if p.strip()]
        sentences.extend(parts)

    chunks = []
    current_chunk = []
    current_len = 0

    for i, sentence in enumerate(sentences):
        slen = len(sentence)
        if current_len + slen > max_chars and current_chunk:
            chunk_text = " ".join(current_chunk).strip()
            if len(chunk_text) > 40:
                chunks.append(chunk_text)
            # Overlap: keep last N sentences
            current_chunk = current_chunk[-overlap_sentences:]
            current_len = sum(len(s) for s in current_chunk)

        current_chunk.append(sentence)
        current_len += slen

    if current_chunk:
        chunk_text = " ".join(current_chunk).strip()
        if len(chunk_text) > 40:
            chunks.append(chunk_text)

    return chunks


# ---------------------------------------------------------------
# Main
# ---------------------------------------------------------------
def create_embeddings():
    log("Loading sentence-transformers model (all-MiniLM-L6-v2)...")
    model = SentenceTransformer("all-MiniLM-L6-v2")
    log("Model loaded successfully.")

    log("Reading resume PDF...")
    text = get_pdf_text()
    if not text:
        log("No text extracted. Aborting.")
        return

    log(f"Extracted {len(text)} characters.")

    chunks = smart_chunk(text, max_chars=600, overlap_sentences=1)
    log(f"Created {len(chunks)} smart chunks.\n")
    for i, c in enumerate(chunks):
        log(f"  Chunk {i+1} ({len(c)} chars): {c[:80]}...")

    log("\nGenerating semantic embeddings...")
    embeddings = model.encode(chunks, show_progress_bar=True, normalize_embeddings=True)

    embeddings_data = []
    for chunk, embedding in zip(chunks, embeddings):
        embeddings_data.append({
            "text": chunk,
            "embedding": embedding.tolist()
        })

    with open(VECTOR_STORE_PATH, "w", encoding="utf-8") as f:
        json.dump(embeddings_data, f)

    log(f"\nDone! Saved {len(embeddings_data)} semantic embeddings to:")
    log(f"  {VECTOR_STORE_PATH}")
    log(f"  Embedding dimensions: {len(embeddings_data[0]['embedding'])}")


if __name__ == "__main__":
    create_embeddings()
