import os
import google.genai as genai
from google.genai import types
import json
import base64
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def get_client():
    api_key = os.environ.get("GEMINI_API_KEY")
    if api_key and api_key != "your_google_gemini_api_key_here":
        try:
            return genai.Client(api_key=api_key)
        except Exception:
            return None
    return None

async def analyze_food(query: str, image: str, mime_type: str, context: dict):
    client = get_client()
    
    # If we have a real client and an image, try calling the real API
    if client and image:
        try:
            image_bytes = base64.b64decode(image)
            prompt = f"Analyze this food. The user is {context.get('age')} years old, has {context.get('conditions')}, taking {context.get('medications')}. Respond strictly in JSON format matching exactly this structure: {{\"food_name\": \"Name\", \"risk_level\": \"High/Medium/Low\", \"warning_message\": \"Short warning\", \"nutrition\": {{\"sugar\": 0, \"carbs\": 0, \"fiber\": 0, \"cals\": 0}}, \"suggested_alternatives\": [{{\"name\": \"Alternative Name\", \"price\": 50}}], \"family_adaptation\": {{\"diabetic\": \"...\", \"normal\": \"...\", \"child\": \"...\"}}}}"
            
            response = client.models.generate_content(
                model='gemini-2.0-flash',
                contents=[
                    types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                    prompt
                ]
            )
            # Try to parse the JSON response
            import re
            json_match = re.search(r'```json\s*(.*?)\s*```', response.text, re.DOTALL)
            json_str = json_match.group(1) if json_match else response.text
            return json.loads(json_str)
        except Exception as e:
            print("Gemini API Error, falling back to simulation:", str(e))
            pass # Fall back to simulation

    # ─── FALLBACK SIMULATION LOGIC ───
    q = query.lower()
    
    if image and q == 'thali':
        # If they uploaded an image without a query, simulate analyzing an image of a Samosa
        q = "samosa"

    if 'samosa' in q or 'sweet' in q or 'jamun' in q:
        risk = "High"
        warning = "🚨 High Risk: Diabetes + Metformin Alert"
        nutrition = {"sugar": 28, "carbs": 45, "fiber": 1, "cals": 480}
    elif 'salad' in q or 'sprout' in q:
        risk = "Low"
        warning = "✅ Excellent Choice for Your Health Profile!"
        nutrition = {"sugar": 3, "carbs": 18, "fiber": 9, "cals": 160}
    else:
        risk = "Medium"
        warning = "⚡ Moderate Risk — Monitor Portions"
        nutrition = {"sugar": 8, "carbs": 52, "fiber": 6, "cals": 320}

    return {
        "food_name": query.capitalize() if query != 'thali' else 'Uploaded Food (Samosa)',
        "risk_level": risk,
        "warning_message": warning,
        "nutrition": nutrition,
        "suggested_alternatives": [
            {"name": "Roasted Makhana", "price": 40},
            {"name": "Moong Dal Sprouts", "price": 60}
        ],
        "family_adaptation": {
            "diabetic": "Avoid - Order Makhana",
            "normal": "1 piece max",
            "child": "2 pieces fine with milk"
        }
    }
