# Narration recordings

`af.pack` (Afrikaans) and `tn.pack` (Setswana) hold computer-generated speech made for K53 Drive.

- Voices: Mimic 3 `af_ZA/google-nwu_low` and `tn_ZA/google-nwu_low` (speaker index 1), https://github.com/MycroftAI/mimic3-voices, CC BY-SA 4.0
- Trained on: "High quality TTS data for four South African languages (af, st, tn, xh)" by Google and North-West University, https://openslr.org/32, CC BY-SA 4.0
- Changes: phrases generated from the game's text, trimmed, levelled and compressed to MP3

These recordings are shared under CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
This licence covers the recordings only, not the rest of the game.

File format: 4-byte little-endian header length, JSON index (`k`: phrase -> [offset, length]), then the MP3 clips.
