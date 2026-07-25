import os
import sys
import json
import subprocess
import urllib.request

# Define directories
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
IMAGES_DIR = os.path.join(BASE_DIR, "images")
AUDIO_DIR = os.path.join(BASE_DIR, "audio")
OUTPUT_DIR = os.path.join(BASE_DIR, "output")

# Font and Music file paths
FONT_PATH = os.path.join(BASE_DIR, "Outfit-SemiBold.ttf")
MUSIC_PATH = os.path.join(BASE_DIR, "background_music.mp3")

# Ensure directories exist
os.makedirs(IMAGES_DIR, exist_ok=True)
os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Unsplash Curated High-Res Images for Singapore Sights (1920x1080)
UNSPLASH_IMAGES = {
    "singapore_intro_skyline.png": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1920&auto=format&fit=crop",
    "singapore_jewel_changi.png": "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=1920&auto=format&fit=crop",
    "singapore_merlion.png": "https://images.unsplash.com/photo-1565538810844-1e119ea168c6?q=80&w=1920&auto=format&fit=crop",
    "singapore_gardens_by_the_bay.png": "https://images.unsplash.com/photo-1542820229-081e0c12af0b?q=80&w=1920&auto=format&fit=crop",
    "singapore_cloud_forest.png": "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1920&auto=format&fit=crop",
    "singapore_chinatown.png": "https://images.unsplash.com/photo-1568241723642-e10db5656910?q=80&w=1920&auto=format&fit=crop",
    "singapore_little_india.png": "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1920&auto=format&fit=crop",
    "singapore_kampong_glam.png": "https://images.unsplash.com/photo-1588668214407-6ea9a6d7c862?q=80&w=1920&auto=format&fit=crop",
    "singapore_hawker_center.png": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1920&auto=format&fit=crop",
    "singapore_chilli_crab.png": "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1920&auto=format&fit=crop",
    "singapore_sentosa.png": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop",
    "singapore_future_eco.png": "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1920&auto=format&fit=crop"
}

def install_dependencies():
    print("Checking and installing python dependencies...")
    try:
        import gtts
        print("gTTS is already installed.")
    except ImportError:
        print("gTTS not found. Installing via pip...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "gTTS"])
        print("gTTS installed successfully.")

def download_assets():
    # Download Google Font
    if not os.path.exists(FONT_PATH):
        print("Downloading premium Google Font (Outfit-SemiBold)...")
        # Direct static Google Fonts gstatic CDN link for Outfit-SemiBold
        font_url = "https://fonts.gstatic.com/s/outfit/v11/08efY9K2RL0gM6906v_WrbOPlLDOKl135Xv_.ttf"
        try:
            urllib.request.urlretrieve(font_url, FONT_PATH)
            print("Font downloaded successfully.")
        except Exception as e:
            print(f"Error downloading font: {e}. Falling back to default system fonts.")

    # Download Background Music (Ambient Cinematic track)
    if not os.path.exists(MUSIC_PATH):
        print("Downloading beautiful ambient background music...")
        # A calm, beautiful, royalty-free ambient piano and pad track from SoundHelix (reliable and safe public direct MP3)
        music_url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        try:
            urllib.request.urlretrieve(music_url, MUSIC_PATH)
            print("Background music downloaded successfully.")
        except Exception as e:
            print(f"Error downloading background music: {e}. Using silent background fallback.")
            # Create a 10 minute silent audio track as fallback
            subprocess.run([
                "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                "-t", "600", "-q:a", "9", MUSIC_PATH
            ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # Download Unsplash Images
    print("Downloading 12 HD Singapore landmarks images from Unsplash...")
    for filename, url in UNSPLASH_IMAGES.items():
        filepath = os.path.join(IMAGES_DIR, filename)
        if not os.path.exists(filepath):
            print(f"Downloading {filename}...")
            try:
                headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
                req = urllib.request.Request(url, headers=headers)
                with urllib.request.urlopen(req) as response, open(filepath, 'wb') as out_file:
                    out_file.write(response.read())
                print(f"Downloaded {filename} successfully.")
            except Exception as e:
                print(f"Error downloading {filename}: {e}. Creating fallback colored gradient image.")
                # Create a fallback colored image with label
                color_map = {
                    "intro": "0x111827", "jewel": "0x064e3b", "merlion": "0x1e3a8a",
                    "gardens": "0x4c1d95", "cloud": "0x14532d", "chinatown": "0x7c2d12",
                    "little": "0x831843", "kampong": "0x78350f", "hawker": "0x1e293b",
                    "chilli": "0x991b1b", "sentosa": "0x075985", "future": "0x022c22"
                }
                label = filename.split('_')[1]
                color = color_map.get(label, "0x1f2937")
                subprocess.run([
                    "ffmpeg", "-y", "-f", "lavfi", f"-i", f"color=c={color}:s=1920x1080:d=1",
                    "-vf", f"drawtext=text='{filename.replace('_', ' ').replace('.png', '').upper()}':fontcolor=white:fontsize=48:x=(w-text_w)/2:y=(h-text_h)/2",
                    "-vframes", "1", filepath
                ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def generate_voiceovers(script_data):
    print("Generating voiceover audio files via Google TTS...")
    from gtts import gTTS
    for chapter in script_data:
        chapter_id = chapter["id"]
        text = chapter["script_text"]
        audio_filename = f"scene_{chapter_id}.mp3"
        audio_filepath = os.path.join(AUDIO_DIR, audio_filename)
        
        if not os.path.exists(audio_filepath):
            print(f"Generating TTS audio for Chapter {chapter_id}: {chapter['title']}...")
            try:
                tts = gTTS(text=text, lang='en', tld='com', slow=False)
                tts.save(audio_filepath)
                print(f"Saved {audio_filename}.")
            except Exception as e:
                print(f"Error generating TTS for Chapter {chapter_id}: {e}. Creating a silent audio file.")
                # Fallback to silence of 45 seconds
                subprocess.run([
                    "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                    "-t", "45", "-q:a", "9", audio_filepath
                ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def escape_ffmpeg_text(text):
    # Escape single quotes and colons for FFmpeg's drawtext filter
    # FFmpeg's drawtext requires very specific escaping:
    # Single quotes need to be escaped, backslashes need to be doubled, colons escaped, commas escaped
    escaped = text.replace('\\', '\\\\')
    escaped = escaped.replace("'", "'\\\\''")
    escaped = escaped.replace(':', '\\:')
    escaped = escaped.replace(',', '\\,')
    escaped = escaped.replace('%', '\\%')
    return escaped

def build_scene_videos(script_data):
    print("Rendering individual scene videos with Ken Burns pan/zoom, fade-in/out, and styled subtitles...")
    
    # Use relative path to avoid Windows drive letter colon issues in FFmpeg
    if os.path.exists(FONT_PATH):
        actual_font = "Outfit-SemiBold.ttf"
    else:
        actual_font = "Arial"
    
    for chapter in script_data:
        chapter_id = chapter["id"]
        title = chapter["title"]
        image_name = chapter["image_name"]
        
        image_path = os.path.join(IMAGES_DIR, image_name)
        audio_path = os.path.join(AUDIO_DIR, f"scene_{chapter_id}.mp3")
        scene_output_path = os.path.join(OUTPUT_DIR, f"scene_{chapter_id}.mp4")
        
        if os.path.exists(scene_output_path):
            print(f"Scene {chapter_id} video already exists. Skipping render.")
            continue
            
        print(f"Rendering Scene {chapter_id} ({title}) - 50 seconds...")
        
        # Build the subtitles drawtext filter chains
        drawtext_filters = []
        for sub in chapter["subtitles"]:
            # Convert timestamp "00:00:08,000" to seconds float
            def hms_to_seconds(ts):
                hms, ms = ts.split(',')
                h, m, s = hms.split(':')
                return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0
            
            start_sec = hms_to_seconds(sub["start"])
            end_sec = hms_to_seconds(sub["end"])
            escaped_text = escape_ffmpeg_text(sub["text"])
            
            # Subtitle drawtext string:
            # - Centered horizontally: x=(w-text_w)/2
            # - Positioned near the bottom: y=h-110
            # - Premium translucent black pill background: box=1:boxcolor=0x000000@0.65:boxborderw=15
            # - Crisp white text: fontcolor=white:fontsize=36
            sub_filter = (
                f"drawtext=fontfile='{actual_font}':text='{escaped_text}':"
                f"x=(w-text_w)/2:y=h-110:fontcolor=white:fontsize=36:"
                f"box=1:boxcolor=0x000000@0.65:boxborderw=15:"
                f"enable='between(t,{start_sec},{end_sec})'"
            )
            drawtext_filters.append(sub_filter)
            
        # Draw Chapter Title in top-left for first 5 seconds of the scene
        escaped_title = escape_ffmpeg_text(f"Chapter {chapter_id}: {title}")
        title_filter = (
            f"drawtext=fontfile='{actual_font}':text='{escaped_title}':"
            f"x=80:y=80:fontcolor=0x10b981:fontsize=40:fontcolor=0x10B981:"
            f"box=1:boxcolor=0x000000@0.5:boxborderw=12:"
            f"enable='between(t,0,5)'"
        )
        drawtext_filters.append(title_filter)
        
        drawtext_chain = ",".join(drawtext_filters)
        
        # Alternating Ken Burns motion directions for a beautiful, diverse cinematic feel
        # Odd chapters zoom in, Even chapters pan/zoom out
        if chapter_id % 2 == 1:
            # Zoom in slowly
            kb_filter = "zoompan=z='min(zoom+0.00005,1.08)':d=1500:s=1920x1080:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
        else:
            # Zoom out slowly (start at 1.08 and shrink)
            kb_filter = "zoompan=z='max(1.08-0.00005*on,1.0)':d=1500:s=1920x1080:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"

        # Apply smooth video and audio fades (0.5s fade-in at start, 0.5s fade-out at end)
        video_filters = f"scale=2048x1152,{kb_filter},{drawtext_chain},fade=t=in:st=0:d=0.5,fade=t=out:st=49.5:d=0.5"
        audio_filters = "afade=t=in:st=0:d=0.5,afade=t=out:st=49.5:d=0.5"
        
        # Run FFmpeg command to compile this scene
        cmd = [
            "ffmpeg", "-y",
            "-loop", "1", "-i", image_path,
            "-i", audio_path,
            "-filter_complex", f"[0:v]{video_filters}[v];[1:a]{audio_filters}[a]",
            "-map", "[v]", "-map", "[a]",
            "-c:v", "libx264", "-profile:v", "high", "-preset", "veryfast", "-crf", "22",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "128k",
            "-t", "50",
            scene_output_path
        ]
        
        print(f"Running FFmpeg for Scene {chapter_id}...")
        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        if result.returncode != 0:
            print(f"Error rendering Scene {chapter_id}:")
            print(result.stderr)
            # Fallback compile without audio filters if aac fails, or basic video
            print("Retrying basic scene compile fallback...")
            subprocess.run([
                "ffmpeg", "-y", "-loop", "1", "-i", image_path, "-i", audio_path,
                "-t", "50", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-shortest", scene_output_path
            ])
        else:
            print(f"Scene {chapter_id} rendered successfully.")

def assemble_final_video(script_data):
    print("Combining all scenes and mixing ambient background music...")
    
    # 1. Create text file listing all scene videos for FFmpeg concat demuxer
    list_filepath = os.path.join(BASE_DIR, "scenes_list.txt")
    with open(list_filepath, "w") as f:
        for chapter in script_data:
            chapter_id = chapter["id"]
            scene_name = f"scene_{chapter_id}.mp4"
            # Concat demuxer needs paths escaped properly or relative paths
            f.write(f"file 'output/{scene_name}'\n")
            
    # 2. Concat all 12 scenes into a single 10-minute video with narration only
    temp_concat_video = os.path.join(BASE_DIR, "temp_concat_voice.mp4")
    print("Concatenating scenes into master timeline...")
    concat_cmd = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", list_filepath,
        "-c", "copy",
        temp_concat_video
    ]
    subprocess.run(concat_cmd)
    
    # 3. Create a looped 10-minute background music track
    temp_looped_music = os.path.join(BASE_DIR, "temp_looped_music.mp3")
    print("Creating looped 10-minute background music track...")
    loop_cmd = [
        "ffmpeg", "-y",
        "-stream_loop", "-1", "-i", MUSIC_PATH,
        "-t", "600",
        "-c:a", "libmp3lame", "-b:a", "192k",
        temp_looped_music
    ]
    subprocess.run(loop_cmd)
    
    # 4. Mix narration video audio with background music (at 10% volume)
    final_output_path = os.path.join(BASE_DIR, "singapore_documentary.mp4")
    print("Mixing final soundtrack (voiceover + 10% background music)...")
    mix_cmd = [
        "ffmpeg", "-y",
        "-i", temp_concat_video,
        "-i", temp_looped_music,
        "-filter_complex", "[0:a]volume=1.0[v_audio]; [1:a]volume=0.10[bg_audio]; [v_audio][bg_audio]amix=inputs=2:duration=first:dropout_transition=2[mixed_audio]",
        "-map", "0:v", "-map", "[mixed_audio]",
        "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k",
        final_output_path
    ]
    subprocess.run(mix_cmd)
    
    # Clean up temporary files
    print("Cleaning up intermediate files...")
    for f in [list_filepath, temp_concat_video, temp_looped_music]:
        if os.path.exists(f):
            os.remove(f)
            
    print(f"SUCCESS! The final 10-minute amazing Singapore video is ready:")
    print(final_output_path)

def main():
    print("=== AMAZING SINGAPORE DOCUMENTARY VIDEO GENERATOR ===")
    
    # Read the script data
    script_file = os.path.join(BASE_DIR, "script.json")
    if not os.path.exists(script_file):
        print(f"Error: {script_file} not found!")
        sys.exit(1)
        
    with open(script_file, "r") as f:
        script_data = json.load(f)
        
    # Execute stages
    install_dependencies()
    download_assets()
    generate_voiceovers(script_data)
    build_scene_videos(script_data)
    assemble_final_video(script_data)
    print("=== RENDERING PIPELINE COMPLETE ===")

if __name__ == "__main__":
    main()
