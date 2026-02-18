import google.generativeai as genai
import os
import sys

api_key = os.environ.get('LLM_API_KEY')
if not api_key:
    # Try reading from .env if not in env (though it should be)
    print("LLM_API_KEY not found in environment")
    sys.exit(1)

genai.configure(api_key=api_key)
try:
    print("Listing models with 'generateContent' support:")
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"CRITICAL ERROR: {e}")
