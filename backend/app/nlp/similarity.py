"""TF-IDF + cosine similarity ranking of resumes against a job description."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from .preprocessing import preprocess, clean_text, tokenize, remove_stopwords, stem_tokens

TOP_KEYWORDS_N = 12

# Generic job-posting boilerplate that scores high in TF-IDF on a single JD but
# isn't a meaningful "skill" to show a recruiter as a match criterion.
GENERIC_TERMS = {
    "experience", "ideal", "candidate", "ideal candidate", "highly", "valued",
    "highly valued", "strong", "team", "join", "role", "looking", "plus",
    "years", "will", "senior", "junior", "responsibilities", "required",
    "preferred", "skills", "work", "working",
}


def _top_keywords(vectorizer: TfidfVectorizer, job_vector, n: int = TOP_KEYWORDS_N) -> list[str]:
    """Return the highest-weighted stemmed terms in the job description's TF-IDF
    vector. Pulls extra candidates since some will be filtered as generic
    boilerplate once mapped back to readable words."""
    feature_names = vectorizer.get_feature_names_out()
    row = job_vector.toarray()[0]
    ranked_idx = row.argsort()[::-1]
    keywords = []
    for i in ranked_idx:
        if row[i] <= 0:
            break
        keywords.append(feature_names[i])
        if len(keywords) >= n * 3:  # overfetch; generic-term filtering happens after readable mapping
            break
    return keywords


def rank_resumes(job_title: str, job_description: str, resumes: list[dict]) -> dict:
    """resumes: list of {id, filename, candidate_name, text, predicted_category}.
    Returns {top_keywords, candidates: [...]} sorted by descending match score.
    """
    if not resumes:
        return {"top_keywords": [], "candidates": []}

    job_processed = preprocess(job_description)
    resume_processed = [preprocess(r["text"]) for r in resumes]

    corpus = [job_processed] + resume_processed
    vectorizer = TfidfVectorizer(max_features=2000, ngram_range=(1, 2))
    tfidf_matrix = vectorizer.fit_transform(corpus)

    job_vector = tfidf_matrix[0:1]
    resume_vectors = tfidf_matrix[1:]

    scores = cosine_similarity(job_vector, resume_vectors)[0]
    keywords = _top_keywords(vectorizer, job_vector)

    # For "matched keywords" per candidate, compare stemmed token sets directly
    # (more intuitive for recruiters than raw TF-IDF n-grams).
    job_tokens = set(stem_tokens(remove_stopwords(tokenize(clean_text(job_description)))))
    job_keywords_readable = _readable_keywords(job_description, keywords)
    job_keywords_readable = _filter_generic(job_keywords_readable)[:TOP_KEYWORDS_N]

    candidates = []
    for i, resume in enumerate(resumes):
        resume_tokens = set(stem_tokens(remove_stopwords(tokenize(clean_text(resume["text"])))))
        overlap = job_tokens & resume_tokens
        matched_readable = [kw for kw in job_keywords_readable if _stem_match(kw, overlap)]

        candidates.append({
            "resume_id": resume["id"],
            "filename": resume["filename"],
            "candidate_name": resume.get("candidate_name"),
            "match_score": round(float(scores[i]) * 100, 1),
            "predicted_category": resume.get("predicted_category"),
            "matched_keywords": matched_readable[:8],
        })

    candidates.sort(key=lambda c: c["match_score"], reverse=True)
    for rank, c in enumerate(candidates, start=1):
        c["rank"] = rank

    return {"top_keywords": job_keywords_readable, "candidates": candidates}


def _readable_keywords(original_text: str, stemmed_keywords: list[str]) -> list[str]:
    """Map stemmed TF-IDF terms back to a readable original-form word from the
    source text, so the UI shows "machine learning" instead of "machin learn"."""
    from .preprocessing import stem_tokens as _stem

    words = set(tokenize(clean_text(original_text)))
    readable = []
    for kw in stemmed_keywords:
        # kw may be a bigram like "machin learn" — try to reconstruct word by word
        parts = kw.split()
        mapped = []
        for part in parts:
            match = next((w for w in words if _stem([w])[0] == part), part)
            mapped.append(match)
        readable.append(" ".join(mapped))
    return readable


def _filter_generic(readable_keywords: list[str]) -> list[str]:
    """Drop generic job-posting boilerplate (and its multi-word phrases) from a
    readable keyword list, deduplicating case-insensitively along the way."""
    seen = set()
    filtered = []
    for kw in readable_keywords:
        words = set(kw.lower().split())
        key = kw.lower()
        if key in seen:
            continue
        if words & GENERIC_TERMS or key in GENERIC_TERMS:
            continue
        seen.add(key)
        filtered.append(kw)
    return filtered


def _stem_match(readable_keyword: str, stemmed_overlap_set: set) -> bool:
    stemmed = stem_tokens(readable_keyword.split())
    return any(s in stemmed_overlap_set for s in stemmed)
