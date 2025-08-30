# Audio Files for Dhikr App

This directory should contain audio files for dhikr recitation in the following format:

## Required Files

### Subhan Allah (سُبْحَانَ ٱللَّٰهِ)
- `subhan_allah_male.mp3` - Male voice recitation
- `subhan_allah_female.mp3` - Female voice recitation

### Alhamdulillah (ٱلْحَمْدُ لِلَّٰهِ)
- `alhamdulillah_male.mp3` - Male voice recitation  
- `alhamdulillah_female.mp3` - Female voice recitation

### Allahu Akbar (ٱللَّٰهُ أَكْبَرُ)
- `allahu_akbar_male.mp3` - Male voice recitation
- `allahu_akbar_female.mp3` - Female voice recitation

## Audio Specifications

- **Duration:** Approximately 3-4 seconds (to fit within 4-second exhale phase)
- **Format:** MP3 or WebM (for web compatibility)
- **Quality:** Clear, peaceful recitation
- **Volume:** Normalized levels across all files

## Notes

- The app gracefully handles missing audio files
- Audio is synchronized with the 4-second exhale breathing phase
- Users can toggle audio on/off and switch between male/female voices
- Audio preloads for smooth playback during sessions

## Adding Audio Files

1. Record or obtain high-quality dhikr recitations
2. Edit to 3-4 second duration
3. Normalize volume levels
4. Save with the exact filenames listed above
5. Place in this `public/audio/` directory

The app will automatically detect and use the audio files when available.

