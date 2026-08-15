import os
import requests
import json

def main():
    url = os.environ.get("VITE_SUPABASE_URL")
    key = os.environ.get("VITE_SUPABASE_ANON_KEY")
    if not url or not key:
        print("Missing credentials")
        return

    headers = {"apikey": key, "Authorization": f"Bearer {key}"}
    
    # Check all banners including inactive ones
    print("--- ALL BANNERS ---")
    res = requests.get(f"{url}/rest/v1/hero_banners?select=*", headers=headers)
    print(res.text)

    # Check site settings header
    print("\n--- SITE SETTINGS HEADER ---")
    res = requests.get(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers)
    print(res.text)

if __name__ == "__main__":
    main()
