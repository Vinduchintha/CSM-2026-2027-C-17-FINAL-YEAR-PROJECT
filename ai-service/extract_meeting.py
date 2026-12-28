
import os
import json
from pathlib import Path
from google import genai


# Locate the latest combined meeting transcript
PROJECT_FOLDER = Path(__file__).resolve().parent.parent
UPLOADS_FOLDER = PROJECT_FOLDER / "backend" / "uploads"

combined_files = list(UPLOADS_FOLDER.glob("*_combined.json"))

if not combined_files:
    raise FileNotFoundError(
        "No combined meeting JSON file found in backend/uploads."
    )

input_file = max(combined_files, key=lambda file: file.stat().st_mtime)

print("Reading meeting file:", input_file.name)

with open(input_file, "r", encoding="utf-8") as file:
    meeting_data = json.load(file)


# Check Gemini API key
api_key = os.environ.get("GEMINI_API_KEY")

if not api_key:
    raise EnvironmentError("GEMINI_API_KEY is not configured.")

client = genai.Client(api_key=api_key)


# Prepare the meeting information
meeting_text = json.dumps(meeting_data, ensure_ascii=False)

prompt = f"""
You are an intelligent software development meeting analysis assistant.

Analyze the following meeting transcript.

Extract these details:

1. Meeting summary.
2. Software development tasks.
3. Bugs and technical issues.
4. Requirements discussed.
5. Technical decisions.
6. Dependencies between tasks.
7. Unresolved issues.

For every task, extract:
- Task title
- Description
- Assigned developer
- Tester, if mentioned
- Deadline
- Priority
- Status
- Evidence timestamp (start and end)
- Speaker

IMPORTANT RULES:
- Never invent a developer, tester, deadline, priority or status.
- If information is not mentioned, return null.
- Distinguish completed work from newly assigned tasks.
- Do not treat a general statement as a confirmed task.
- Use only information supported by the transcript.
- Include evidence timestamps for extracted information.
- Return valid JSON only.

MEETING TRANSCRIPT:
{meeting_text}
"""


print("Sending meeting transcript to Gemini...")
print("Please wait...")

response = client.models.generate_content(
    model="gemini-3.8-flash",
    contents=prompt,
    config={
        "response_mime_type": "application/json",
        "temperature": 0.2
    }
)

# Convert Gemini response into JSON
analysis_data = json.loads(response.text)

output_file = input_file.with_name(
    input_file.stem.replace("_combined", "") + "_gemini_analysis.json"
)

with open(output_file, "w", encoding="utf-8") as file:
    json.dump(
        analysis_data,
        file,
        indent=4,
        ensure_ascii=False
    )

print("\nGemini analysis completed successfully!")
print("Analysis saved to:", output_file)
