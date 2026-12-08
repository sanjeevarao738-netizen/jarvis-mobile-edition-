ing
STEP 2 — THE COMPLETE CODE voice_test.py • jarvis_Ai folder
voice_test.py — Complete Source Code
1 import sounddevice as sd
2 import numpy as np
3 from faster_whisper import WhisperModel
4 import pyttsx3
5
6 print(" Listening... Speak now (3 seconds)!")
7
8 # 1. Record Audio
9 samplerate = 16000
10 duration = 3
11 print(f" Recording for {duration} seconds...")
12
13 recording = sd.rec(int(duration * samplerate),
14 samplerate=samplerate,
15 channels=1,
16 dtype="int16")
17 sd.wait()
18 print(" Recording complete!")
19
20 # 2. Convert to float32 for Whisper (normalize)
21 audio_float = recording.flatten().astype(np.float32) / 32768.0
22
23 # 3. Transcribe Speech to Text
24 print(" Processing audio...")
25 model = WhisperModel("tiny", device="cpu", compute_type="int8")
26 segments, info = model.transcribe(audio_float, beam_size=1, language="en")
27
28 text = "".join([segment.text for segment in segments])
29 print(f" You said: {text.strip()}")
30
31 # 4. Text to Speech Response
32 if text.strip():
33 print(" Jarvis Speaking...")
34 engine = pyttsx3.init()
35 engine.setProperty("rate", 150) # Speed of speech
36 engine.say(text)
37 engine.runAndWait()
38 else:
39 print(" No speech detected. Try speaking louder!")
40
41 print(" Task Complete!")
■ STEP 3 — HOW TO RUN
01 Save the code as voice_test.py in your jarvis_Ai folder 02 Open VS Code Terminal (Ctrl + ` )
03 Type: python voice_test.py and press Enter 04 Wait for the "Listening..." message to appear
05 Speak clearly into your mic for 3 seconds 06 Watch JARVIS transcribe AND speak back your words!
