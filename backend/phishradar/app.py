from flask import Flask, request, jsonify
from scraper import scrape_site
from detector import detect_phishing

app = Flask(__name__)

@app.route('/')
def home():
    return "PhishRadar API is running! Use POST /scan with a JSON body."

@app.route('/scan', methods=['POST'])
def scan():
    data = request.get_json()
    url = data.get("url")

    if not url:
        return jsonify({"error": "URL is required"}), 400

    title, html = scrape_site(url)
    detection_result = detect_phishing(url, html)

    return jsonify({
        "url": url,
        "title": title,
        "is_phishing": detection_result["is_phishing"],
        "reasons": detection_result["reasons"]
    })

if __name__ == '__main__':
    app.run(debug=True)
