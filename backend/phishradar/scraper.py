import requests
from bs4 import BeautifulSoup

def scrape_site(url):
    try:
        response = requests.get(url, timeout=5)
        response.raise_for_status()
        html = response.text
        soup = BeautifulSoup(html, "html.parser")
        title = soup.title.string if soup.title else "No Title"
        return title, html
    except Exception as e:
        return "Error", str(e)
