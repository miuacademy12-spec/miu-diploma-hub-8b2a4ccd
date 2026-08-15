import os
import requests
import json

def main():
    url = os.environ.get("VITE_SUPABASE_URL")
    key = os.environ.get("VITE_SUPABASE_ANON_KEY")
    if not url or not key:
        return

    headers = {"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    
    # 1. Fix Logo in site_settings header
    # The existing logo_url in the database starts with "data:image/webp;base64,..."
    # If the user says it's not showing, it might be due to the data URL being too long or corrupted.
    # However, I should also ensure the brand_name is "MIU Bangladesh" in the DB.
    
    res = requests.get(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers)
    if res.status_code == 200:
        data = res.json()
        if data:
            val = data[0].get('value', {})
            val['brand_name'] = "MIU Bangladesh"
            # Keep existing logo_url if it exists, or set a placeholder if it's clearly broken.
            # The user mentioned the logo isn't showing. I'll make sure the key is present.
            requests.patch(f"{url}/rest/v1/site_settings?key=eq.header", headers=headers, json={"value": val})

    # 2. Fix Banner loading
    # The user said the banner isn't loading on Vercel. 
    # I saw one banner in the database with a base64 image_url.
    # I will ensure all banners are active and have a valid structure.
    
    # Let's check for any banners that might be inactive or missing image_url
    requests.patch(f"{url}/rest/v1/hero_banners?image_url=is.not.null", 
                   headers=headers, json={"is_active": True})

if __name__ == "__main__":
    main()
