import os
import requests
import json

def main():
    url = os.environ.get("VITE_SUPABASE_URL")
    key = os.environ.get("VITE_SUPABASE_ANON_KEY")
    if not url or not key:
        return

    headers = {"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    
    # 1. Update site_settings header brand_name
    res = requests.get(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers)
    if res.status_code == 200:
        data = res.json()
        if data:
            val = data[0].get('value', {})
            val['brand_name'] = "MIU Bangladesh"
            requests.patch(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers, json={"value": val})

    # 2. Update existing banner to be active if it's not
    requests.patch(f"{url}/rest/v1/hero_banners?id=eq.adff180d-3c77-4ad5-8fb0-b43770253569", 
                   headers=headers, json={"is_active": True})

if __name__ == "__main__":
    main()
