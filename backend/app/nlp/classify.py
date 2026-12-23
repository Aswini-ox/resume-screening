"""Loads the persisted vectorizer + best classifier and predicts a resume's
job category with a confidence score."""
import os
import joblib

from ..config import settings
from .preprocessing import preprocess
from .train import VECTORIZER_PATH, CLASSIFIER_PATH


class ClassifierNotTrainedError(RuntimeError):
    pass


def _load():
    if not (os.path.exists(VECTORIZER_PATH) and os.path.exists(CLASSIFIER_PATH)):
        raise ClassifierNotTrainedError(
            "No trained classifier found yet. Trigger a training run via POST /api/train first."
        )
    vectorizer = joblib.load(VECTORIZER_PATH)
    classifier = joblib.load(CLASSIFIER_PATH)
    return vectorizer, classifier


def predict_category(text: str) -> dict:
    vectorizer, classifier = _load()

    processed = preprocess(text)
    vec = vectorizer.transform([processed])

    prediction = classifier.predict(vec)[0]
    confidence = None
    if hasattr(classifier, "predict_proba"):
        probs = classifier.predict_proba(vec)[0]
        confidence = float(max(probs))

    return {"category": prediction, "confidence": confidence}
