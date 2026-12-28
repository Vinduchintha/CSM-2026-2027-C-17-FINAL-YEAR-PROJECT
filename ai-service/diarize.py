
import os
import sys
import json
from pathlib import Path

import av
import numpy as np
import torch
from pyannote.audio import Pipeline


def identify_speakers(file_path):

    audio_file = Path(file_path)

    if not audio_file.exists():
        print("Error: Meeting recording not found.")
        return

    token = os.environ.get("HF_TOKEN")

    if not token:
        print("Error: Hugging Face token is not configured.")
        return

    try:
        print("Extracting audio from the meeting video...")

        audio_samples = []

        container = av.open(str(audio_file))

        audio_stream = next(
            (stream for stream in container.streams
             if stream.type == "audio"),
            None
        )

        if audio_stream is None:
            print("Error: No audio stream found in this file.")
            return

        resampler = av.AudioResampler(
            format="s16",
            layout="mono",
            rate=16000
        )

        for frame in container.decode(audio=0):

            resampled_frames = resampler.resample(frame)

            for resampled_frame in resampled_frames:
                samples = resampled_frame.to_ndarray()
                audio_samples.append(samples.reshape(-1))

        for resampled_frame in resampler.resample(None):
            samples = resampled_frame.to_ndarray()
            audio_samples.append(samples.reshape(-1))

        container.close()

        if not audio_samples:
            print("Error: Could not extract audio.")
            return

        audio_data = np.concatenate(audio_samples)

        audio_data = audio_data.astype(np.float32) / 32768.0

        waveform = torch.from_numpy(audio_data).unsqueeze(0)

        print("Audio extracted successfully!")

        print("Loading pyannote speaker diarization model...")

        pipeline = Pipeline.from_pretrained(
            "pyannote/speaker-diarization-community-1",
            token=token
        )

        if pipeline is None:
            print("Error: Could not load the model.")
            return

        print("Identifying speakers in the meeting...")
        print("Please wait...")

        output = pipeline({
            "waveform": waveform,
            "sample_rate": 16000
        })

        results = []

        for turn, speaker in output.speaker_diarization:

            results.append({
                "start": round(turn.start, 2),
                "end": round(turn.end, 2),
                "speaker": str(speaker)
            })

        total_speakers = len(set(
            item["speaker"] for item in results
        ))

        output_data = {
            "recording": audio_file.name,
            "total_speakers": total_speakers,
            "segments": results
        }

        output_file = audio_file.with_name(
            audio_file.stem + "_speakers.json"
        )

        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(
                output_data,
                f,
                indent=4,
                ensure_ascii=False
            )

        print("Speaker identification completed successfully!")
        print("Number of speakers:", total_speakers)
        print("Results saved to:", output_file)

    except Exception as e:
        print("Speaker identification failed.")
        print("Error:", str(e))


if __name__ == "__main__":

    if len(sys.argv) < 2:
        print("Usage: python diarize.py <audio_or_video_path>")
    else:
        identify_speakers(sys.argv[1])
