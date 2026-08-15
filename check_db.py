import os
import json
import requests

def main():
    # Attempt to read from Supabase via REST API if possible, or just check connectivity
    url = os.environ.get("VITE_SUPABASE_URL")
    key = os.environ.get("VITE_SUPABASE_ANON_KEY")
    
    if not url or not key:
        print("Missing Supabase credentials in environment.")
        return

    headers = {
        "apikey": key,
        "Authorization": f"Bearer {key}"
    }
    
    try:
        response = requests.get(f"{url}/rest/v1/hero_banners?is_active=eq.true&order=sort_order", headers=headers)
        if response.status_code == 200:
            data = response.json()
            print(f"Banners count: {len(data)}")
            for b in data:
                print(f"ID: {b.get('id')}, Title: {b.get('title')}, URL: {b.get('image_url')}")
        else:
            print(f"Error fetching banners: {response.status_code} - {response.text}")
            
        # Check site_settings for brand_name
        response = requests.get(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers)
        if response.status_code == 200:
            data = response.json()
            if data:
                print(f"Site settings header: {json.dumps(data[0].get('value'))}")
            else:
                print("No site settings found for 'header'.")
        else:
            print(f"Error fetching site settings: {response.status_code}")

    except Exception as e:
        print(f"Exception: {str(e)}")

if __name__ == "__main__":
    main()
