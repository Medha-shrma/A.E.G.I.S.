import re
import joblib
import pandas as pd

MODEL_PATH = "phishing_model.pkl"
model = joblib.load(MODEL_PATH)

SUSPICIOUS_KEYWORDS = [
    "verify your account",
    "login immediately",
    "urgent action required",
    "update your password",
    "confirm your identity"
]

BLACKLISTED_DOMAINS = [
    "phishy.com",
    "malicious.co",
    "stealyourinfo.net"
]

def check_url_blacklist(url):
    return any(domain in url.lower() for domain in BLACKLISTED_DOMAINS)

def check_suspicious_keywords(html):
    html_lower = html.lower()
    return [kw for kw in SUSPICIOUS_KEYWORDS if kw in html_lower]

def extract_features(url):
    return pd.DataFrame([{
        "url_length": len(url),
        "num_digits": sum(c.isdigit() for c in url),
        "num_special_chars": sum(not c.isalnum() for c in url),
        "has_https": int("https" in url.lower()),
        "count_at": url.count("@"),
        "count_dash": url.count("-"),
        "count_dot": url.count(".")
    }])

def detect_phishing(url, html):
    results = {"is_phishing": False, "reasons": []}

    if check_url_blacklist(url):
        results["is_phishing"] = True
        results["reasons"].append("URL is in blacklist.")

    found_keywords = check_suspicious_keywords(html)
    if found_keywords:
        results["is_phishing"] = True
        results["reasons"].append("Contains suspicious keywords: " + ", ".join(found_keywords))

    if re.search(r"login|bank|secure|account", url.lower()):
        results["reasons"].append("URL contains suspicious words related to login or banking.")

    features = extract_features(url)
    prediction = model.predict(features)[0]
    if prediction:
        results["is_phishing"] = True
        results["reasons"].append("ML model detected phishing characteristics.")

    return results
