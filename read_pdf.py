from pdfminer.high_level import extract_text
import sys

try:
    text = extract_text("Tech_Intern_Assessment.pdf")
    print(text)
except Exception as e:
    print(f"Error reading PDF: {e}")
