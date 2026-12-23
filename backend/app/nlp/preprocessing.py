"""Text preprocessing: cleaning, tokenization, stopword removal, and stemming.

Uses NLTK's PorterStemmer, which is a pure rule-based algorithm and needs no
external corpus downloads — so this works offline / in a minimal Docker image,
unlike full lemmatization (WordNet) which requires downloading corpora at
runtime. In practice, stemming is a common lightweight stand-in for
lemmatization in resume-screening / IR pipelines.
"""
import re

from nltk.stem import PorterStemmer

_stemmer = PorterStemmer()

# A compact stopword list (avoids requiring the NLTK "stopwords" corpus download).
STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "been", "but", "by", "for", "from",
    "has", "have", "he", "her", "his", "i", "in", "is", "it", "its", "of", "on",
    "or", "our", "she", "that", "the", "their", "there", "they", "this", "to",
    "was", "we", "were", "will", "with", "you", "your", "not", "no", "do", "does",
    "did", "so", "such", "than", "then", "them", "these", "those", "very", "can",
    "could", "would", "should", "may", "might", "must", "also", "into", "over",
    "under", "up", "down", "out", "about", "above", "below", "again", "further",
}

TOKEN_RE = re.compile(r"[a-zA-Z][a-zA-Z\-\+#./]{1,}")


def clean_text(text: str) -> str:
    """Lowercase and strip anything that isn't useful signal for a keyword search."""
    text = text.lower()
    text = re.sub(r"\S+@\S+", " ", text)  # emails
    text = re.sub(r"http\S+|www\.\S+", " ", text)  # urls
    text = re.sub(r"[^a-z0-9\s\-\+#./]", " ", text)  # keep tech tokens like c++, ci/cd
    text = re.sub(r"\s+", " ", text).strip()
    return text


def tokenize(text: str) -> list[str]:
    return TOKEN_RE.findall(text)


def remove_stopwords(tokens: list[str]) -> list[str]:
    return [t for t in tokens if t not in STOPWORDS and len(t) > 1]


def stem_tokens(tokens: list[str]) -> list[str]:
    return [_stemmer.stem(t) for t in tokens]


def preprocess(text: str) -> str:
    """Full pipeline: clean -> tokenize -> remove stopwords -> stem -> rejoin.
    Returns a single space-joined string, ready for a scikit-learn vectorizer.
    """
    cleaned = clean_text(text)
    tokens = tokenize(cleaned)
    tokens = remove_stopwords(tokens)
    tokens = stem_tokens(tokens)
    return " ".join(tokens)
