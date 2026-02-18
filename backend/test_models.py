import google.generativeai as genai
import os

api_key = os.environ.get('LLM_API_KEY')
genai.configure(api_key=api_key)

print("Starting model fallback test...")
models_to_test = []
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            models_to_test.append(m.name)
except Exception as e:
    print(f"Error listing models: {e}")

for model_name in models_to_test:
    print(f"Testing {model_name}...")
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Say hi", generation_config={"max_output_tokens": 5})
        print(f"SUCCESS with {model_name}: {response.text}")
        break
    except Exception as e:
        print(f"FAILED {model_name}: {e}")
