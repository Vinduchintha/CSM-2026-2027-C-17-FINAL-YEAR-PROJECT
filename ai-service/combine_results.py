
import json
from pathlib import Path


UPLOADS = Path("../backend/uploads")

recording_name = "abecdd13-2d91-45cd-bce2-aba213b0cd4f"

transcript_file = UPLOADS / f"{recording_name}_transcript.json"
speaker_file = UPLOADS / f"{recording_name}_speakers.json"


with open(transcript_file, "r", encoding="utf-8") as f:
    transcript_data = json.load(f)

with open(speaker_file, "r", encoding="utf-8") as f:
    speaker_data = json.load(f)


combined_segments = []

for speech in transcript_data["segments"]:

    speech_start = speech["start"]
    speech_end = speech["end"]

    best_speaker = "UNKNOWN"
    maximum_overlap = 0

    for speaker in speaker_data["segments"]:

        overlap = max(
            0,
            min(speech_end, speaker["end"])
            - max(speech_start, speaker["start"])
        )

        if overlap > maximum_overlap:
            maximum_overlap = overlap
            best_speaker = speaker["speaker"]

    combined_segments.append({
        "start": speech_start,
        "end": speech_end,
        "speaker": best_speaker,
        "text": speech["text"]
    })


combined_data = {
    "recording": speaker_data["recording"],
    "total_speakers": speaker_data["total_speakers"],
    "language": transcript_data["language"],
    "segments": combined_segments
}


output_file = UPLOADS / f"{recording_name}_combined.json"

with open(output_file, "w", encoding="utf-8") as f:
    json.dump(combined_data, f, indent=4, ensure_ascii=False)

print("Transcript and speaker information combined successfully!")
print("Output saved to:", output_file)
