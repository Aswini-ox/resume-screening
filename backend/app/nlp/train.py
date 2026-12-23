"""Trains and compares three classic classifiers (Naive Bayes, SVM, Logistic
Regression) on TF-IDF features to predict a resume's job category, logs all
three to MLflow, and persists the best-performing one for live inference.
"""
import os
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import SVC

from ..config import settings
from .preprocessing import preprocess

os.makedirs(settings.model_dir, exist_ok=True)

VECTORIZER_PATH = os.path.join(settings.model_dir, "vectorizer.joblib")
CLASSIFIER_PATH = os.path.join(settings.model_dir, "classifier.joblib")
META_PATH = os.path.join(settings.model_dir, "classifier_meta.joblib")

MODEL_FACTORIES = {
    "Naive Bayes": lambda: MultinomialNB(),
    "SVM": lambda: SVC(kernel="linear", probability=True, random_state=42),
    "Logistic Regression": lambda: LogisticRegression(max_iter=1000, random_state=42),
}


def _configure_mlflow():
    import mlflow
    mlflow.set_tracking_uri(settings.mlflow_tracking_uri)
    mlflow.set_experiment("resume-screening")
    return mlflow


def run_training(csv_path: str, test_size: float = 0.2) -> dict:
    df = pd.read_csv(csv_path)
    df["processed"] = df["text"].apply(preprocess)

    X_train, X_test, y_train, y_test = train_test_split(
        df["processed"], df["category"], test_size=test_size, random_state=42, stratify=df["category"]
    )

    vectorizer = TfidfVectorizer(max_features=3000, ngram_range=(1, 2))
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    mlflow_run_id = None
    results = {}
    fitted_models = {}

    try:
        mlflow = _configure_mlflow()
        run_ctx = mlflow.start_run()
    except Exception as exc:  # pragma: no cover - MLflow is best-effort
        print(f"[train] MLflow logging skipped: {exc}")
        mlflow = None
        run_ctx = None

    for name, factory in MODEL_FACTORIES.items():
        model = factory()
        model.fit(X_train_vec, y_train)
        preds = model.predict(X_test_vec)

        acc = accuracy_score(y_test, preds)
        f1 = f1_score(y_test, preds, average="weighted")

        results[name] = {"accuracy": acc, "f1_score": f1}
        fitted_models[name] = model

        if mlflow is not None:
            try:
                safe_name = name.lower().replace(" ", "_")
                mlflow.log_metric(f"{safe_name}_accuracy", acc)
                mlflow.log_metric(f"{safe_name}_f1", f1)
            except Exception as exc:
                print(f"[train] MLflow metric logging skipped: {exc}")

    best_name = max(results, key=lambda k: results[k]["accuracy"])
    best_model = fitted_models[best_name]

    if mlflow is not None:
        try:
            mlflow.log_param("best_model", best_name)
            mlflow.log_param("n_samples", len(df))
            mlflow.sklearn.log_model(best_model, "classifier")
            mlflow_run_id = mlflow.active_run().info.run_id
            mlflow.end_run()
        except Exception as exc:
            print(f"[train] MLflow model logging skipped: {exc}")

    # Persist artifacts for live inference.
    joblib.dump(vectorizer, VECTORIZER_PATH)
    joblib.dump(best_model, CLASSIFIER_PATH)
    joblib.dump(
        {"best_model": best_name, "classes": list(best_model.classes_)},
        META_PATH,
    )

    return {
        "n_samples": len(df),
        "best_model": best_name,
        "best_accuracy": results[best_name]["accuracy"],
        "model_scores": [
            {"model": name, "accuracy": r["accuracy"], "f1_score": r["f1_score"]}
            for name, r in results.items()
        ],
        "mlflow_run_id": mlflow_run_id,
    }
