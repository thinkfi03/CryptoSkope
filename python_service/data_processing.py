import pandas as pd
import requests
from bs4 import BeautifulSoup
from datetime import datetime
import json

def aggregate_data():
    try:
        response = requests.get("https://api.coingecko.com/api/v3/coins/markets",
                              params={
                                  "vs_currency": "usd",
                                  "order": "market_cap_desc",
                                  "per_page": 10,
                                  "page": 1
                              }, timeout=10)

        if response.status_code == 200:
            data = response.json()
            df = pd.DataFrame(data)

            # Calculate metrics and return as JSON
            metrics = {
                "total_market_cap": float(df["market_cap"].sum()),
                "avg_price": float(df["current_price"].mean()),
                "total_volume_24h": float(df["total_volume"].sum()),
                "avg_price_change_24h": float(df["price_change_percentage_24h"].mean()),
                "top_coin": df.iloc[0]["symbol"].upper(),
                "timestamp": datetime.utcnow().isoformat(),
                "coins_analyzed": len(df)
            }
            return metrics
        else:
            return {"error": "Failed to fetch market data"}
    except Exception as e:
        return {"error": str(e)}

# Scrape data from a given URL and extract key information
def scrape_data(url: str):
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, timeout=10, headers=headers)

        soup = BeautifulSoup(response.text, 'html.parser')

        title = soup.find('title')
        title_text = title.get_text().strip() if title else "No title"

        meta_desc = soup.find('meta', attrs={'name': 'description'})
        description = meta_desc.get('content', '') if meta_desc else ""

        headings = [h.get_text().strip() for h in soup.find_all(['h1', 'h2', 'h3'])[:5]]

        links = soup.find_all('a', href=True)
        external_links = [link['href'] for link in links if link['href'].startswith('http')][:10]
        # Return structured data about the scraped page

        return {
            "url": url,
            "title": title_text,
            "description": description[:200],
            "status_code": response.status_code,
            "content_length": len(response.text),
            "headings": headings,
            "external_links_count": len(external_links),
            "sample_links": external_links,
            "scraped_at": datetime.utcnow().isoformat()
        }
    except Exception as e:
        return {"url": url, "error": str(e)}