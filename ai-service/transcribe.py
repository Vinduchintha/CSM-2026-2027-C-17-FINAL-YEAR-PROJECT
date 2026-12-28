
import sys
import json
from pathlib import Path
from faster_whisper import WhisperModel


def transcribe_audio(file_path):

    file = Path(file_path)

    if not file.exists():
        print("Error: Audio or video file not found.")
        return

    print("Loading Faster-Whisper model...")

    model = WhisperModel(
        "small",
        device="cpu",
        compute_type="int8"
    )

    print("Transcribing meeting recording...")

    segments, info = model.transcribe(
        str(file),
        beam_size=5
    )

    results = []

    for segment in segments:
        results.append({
            "start": round(segment.start, 2),
            "end": round(segment.end, 2),
            "text": segment.text.strip()
        })

    output = {
        "language": info.language,
        "segments": results
    }

    output_file = file.with_name(
        file.stem + "_transcript.json"
    )

    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(
            output,
            f,
            indent=4,
            ensure_ascii=False
        )

    print("Transcription completed successfully!")
    print("Transcript saved to:", output_file)


if __name__ == "__main__":

    if len(sys.argv) < 2:
        print("Usage: python transcribe.py <audio_or_video_path>")
    else:
        transcribe_audio(sys.argv[1])
