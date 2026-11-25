import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

function getFfmpegPath(): string {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  const userHome = process.env.USERPROFILE || process.env.HOME || 'C:\\Users\\nishant';
  const candidate = path.join(userHome, 'Documents', 'lib', 'ffmpeg', 'ffmpeg-7.0-essentials_build', 'ffmpeg.exe');
  if (fs.existsSync(candidate)) {
    return candidate;
  }
  return 'ffmpeg';
}

function getYtDlpPath(): string {
  if (process.env.YTDLP_PATH) return process.env.YTDLP_PATH;
  const userHome = process.env.USERPROFILE || process.env.HOME || 'C:\\Users\\nishant';
  const candidate = path.join(userHome, 'Documents', 'lib', 'ffmpeg', 'ffmpeg-7.0-essentials_build', 'yt-dlp.exe');
  if (fs.existsSync(candidate)) return candidate;
  return 'yt-dlp';
}

function getFfmpegDir(): string {
  const userHome = process.env.USERPROFILE || process.env.HOME || 'C:\\Users\\nishant';
  const dir = path.join(userHome, 'Documents', 'lib', 'ffmpeg', 'ffmpeg-7.0-essentials_build');
  if (fs.existsSync(dir)) return dir;
  return '';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      videoPath,
      startTime = 0,
      endTime = 30,
      cropMode = 'blur-bg', // 'blur-bg' | 'center-crop' | 'fit'
      cropOffset = 0, // -50 to +50
      hookText = '',
      showHook = true,
      subtitlePreset = 'hormozi', // 'hormozi' | 'mrbeast' | 'none'
      captions = [],
    } = body;

    const ffmpegBin = getFfmpegPath();
    const duration = Math.max(1, Number(endTime) - Number(startTime));

    // Resolve input video file
    let resolvedInput = '';
    let isPreCut = false;

    const isYouTube =
      typeof videoPath === 'string' &&
      (videoPath.includes('youtube.com') ||
        videoPath.includes('youtu.be') ||
        /^[a-zA-Z0-9_-]{11}$/.test(videoPath));

    if (isYouTube) {
      const ytUrl = videoPath.startsWith('http')
        ? videoPath
        : `https://www.youtube.com/watch?v=${videoPath}`;
      const ytdlpBin = getYtDlpPath();
      const ffmpegDir = getFfmpegDir();
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const sliceFilename = `yt_slice_${Date.now()}.mp4`;
      const slicePath = path.join(uploadsDir, sliceFilename);

      const nodeBin = 'C:\\Program Files\\nodejs\\node.exe';
      // Fast section download: only downloads the requested 30s-45s duration with proper audio+video
      const ytArgs = [
        '--no-playlist',
        '--js-runtimes',
        `node:${nodeBin}`,
        '--download-sections',
        `*${startTime}-${endTime}`,
        '-f',
        'bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720][ext=mp4]/best[ext=mp4]/best',
        '--merge-output-format',
        'mp4',
        '--force-overwrites',
        '-o',
        slicePath,
      ];
      if (ffmpegDir) {
        ytArgs.push('--ffmpeg-location', ffmpegDir);
      }
      ytArgs.push(ytUrl);

      console.log(`Downloading YouTube slice: ${ytdlpBin} ${ytArgs.join(' ')}`);

      await new Promise<void>((resolve, reject) => {
        const proc = spawn(ytdlpBin, ytArgs);
        let err = '';
        const timeout = setTimeout(() => {
          try {
            proc.kill();
          } catch {}
          reject(new Error('YouTube slice download timed out after 45s'));
        }, 45000);

        proc.stderr.on('data', (d) => (err += d.toString()));
        proc.on('close', (code) => {
          clearTimeout(timeout);
          if (code === 0 && fs.existsSync(slicePath)) {
            resolvedInput = slicePath;
            resolve();
          } else {
            // Check if yt-dlp saved with slight extension variance
            const found = fs
              .readdirSync(uploadsDir)
              .find((f) => f.startsWith(`yt_slice_`));
            if (found && fs.existsSync(path.join(uploadsDir, found))) {
              resolvedInput = path.join(uploadsDir, found);
              resolve();
            } else {
              reject(new Error(`Failed to download YouTube section: ${err.slice(-250)}`));
            }
          }
        });
        proc.on('error', (err) => {
          clearTimeout(timeout);
          reject(err);
        });
      });

      isPreCut = true;
    } else {
      if (videoPath.startsWith('/')) {
        resolvedInput = path.join(process.cwd(), 'public', videoPath.replace(/^\//, ''));
      } else if (path.isAbsolute(videoPath)) {
        resolvedInput = videoPath;
      } else {
        resolvedInput = path.join(process.cwd(), 'public', videoPath);
      }

      if (!fs.existsSync(resolvedInput)) {
        const demoPath = path.join(process.cwd(), 'public', 'demo-podcast.mp4');
        if (fs.existsSync(demoPath)) {
          resolvedInput = demoPath;
        } else {
          return NextResponse.json(
            { error: `Input video not found: ${resolvedInput}` },
            { status: 400 }
          );
        }
      }
    }
    const timestamp = Date.now();
    const outputFilename = `reel_${timestamp}.mp4`;
    const exportDir = path.join(process.cwd(), 'public', 'exports');
    
    if (!fs.existsSync(exportDir)) {
      fs.mkdirSync(exportDir, { recursive: true });
    }

    const outputPath = path.join(exportDir, outputFilename);

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Helper functions for ASS subtitle generation
    const formatAssTime = (seconds: number) => {
      const clamped = Math.max(0, seconds);
      const h = Math.floor(clamped / 3600);
      const m = Math.floor((clamped % 3600) / 60);
      const s = Math.floor(clamped % 60);
      const cs = Math.floor((clamped % 1) * 100);
      return `${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}.${cs < 10 ? '0' : ''}${cs}`;
    };

    const escapeAss = (str: string) => {
      return str
        .replace(/\\/g, '\\\\')
        .replace(/{/g, '\\{')
        .replace(/}/g, '\\}')
        .replace(/(\r\n|\n|\r)/gm, ' ');
    };

    // Determine if we need an ASS subtitle file (for hook banner and/or animated captions)
    let assPath: string | null = null;
    let assRelPath: string | null = null;

    const hasHook = Boolean(showHook && hookText && hookText.trim().length > 0);
    const hasCaptions = Boolean(
      subtitlePreset !== 'none' && Array.isArray(captions) && captions.length > 0
    );

    if (hasHook || hasCaptions) {
      const assFilename = `subs_${timestamp}.ass`;
      assPath = path.join(uploadsDir, assFilename);
      assRelPath = `public/uploads/${assFilename}`;

      const activeColor = subtitlePreset === 'mrbeast' ? '&H004ADE80' : '&H0000FFFF'; // MrBeast neon green or Hormozi vibrant yellow

      let assContent = `[Script Info]
Title: Shorts Reel Subtitles
ScriptType: v4.00+
WrapStyle: 0
ScaledBorderAndShadow: yes
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: HookBanner,Arial,52,&H0000FFFF,&H000000FF,&H00000000,&HB0000000,-1,0,0,0,100,100,0,0,3,14,0,8,60,60,160,1
Style: SubActive,Arial,66,&H00FFFFFF,&H000000FF,&H00000000,&HB0000000,-1,0,0,0,100,100,0,0,1,6,0,2,40,40,260,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

      // 1. Hook Banner Event
      if (hasHook) {
        const cleanHook = escapeAss(hookText.trim().toUpperCase());
        assContent += `Dialogue: 0,${formatAssTime(0)},${formatAssTime(duration)},HookBanner,,0,0,0,,${cleanHook}\n`;
      }

      // 2. Subtitles with Kinetic active-word highlighting
      if (hasCaptions) {
        for (const cap of captions) {
          const capStart = Math.max(0, cap.start - startTime);
          const capEnd = Math.min(duration, cap.end - startTime);
          if (capEnd <= capStart || capStart >= duration) continue;

          const words = cap.text.trim().split(/\s+/).filter(Boolean);
          if (words.length === 0) continue;

          const segDuration = capEnd - capStart;
          for (let i = 0; i < words.length; i++) {
            const wStart = capStart + (i / words.length) * segDuration;
            const wEnd = capStart + ((i + 1) / words.length) * segDuration;
            const prev = words.slice(0, i).join(' ');
            const active = words[i];
            const next = words.slice(i + 1).join(' ');

            const lineText = `${prev ? escapeAss(prev) + ' ' : ''}{\\c${activeColor}&\\b1}${escapeAss(active)}{\\c&H00FFFFFF&\\b0}${next ? ' ' + escapeAss(next) : ''}`;
            assContent += `Dialogue: 0,${formatAssTime(wStart)},${formatAssTime(wEnd)},SubActive,,0,0,0,,${lineText}\n`;
          }
        }
      }

      fs.writeFileSync(assPath, assContent, 'utf-8');
      console.log(`Generated ASS subtitles: ${assPath}`);
    }

    // Build FFmpeg video filter for 9:16 Instagram/FB Reel (1080x1920)
    const assFilter = assRelPath ? `,ass='${assRelPath}'` : '';
    let filterGraph = '';

    if (cropMode === 'blur-bg') {
      // High-performance blur canvas: downscale to 360x640 for lightning-fast blur then upscale to 1080x1920
      filterGraph = `split[a][b];[a]scale=360:640:force_original_aspect_ratio=increase,crop=360:640,boxblur=10:1,scale=1080:1920[bg];[b]scale=1080:-1[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2${assFilter}`;
    } else if (cropMode === 'center-crop') {
      const normalizedRatio = Math.max(0, Math.min(1, 0.5 + cropOffset / 100));
      filterGraph = `scale=-1:1920,crop=1080:1920:(in_w-1080)*${normalizedRatio.toFixed(3)}:0${assFilter}`;
    } else {
      filterGraph = `scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(1080-iw)/2:(1920-ih)/2:black${assFilter}`;
    }

    const args = ['-y'];
    if (!isPreCut) {
      args.push('-ss', String(startTime), '-t', String(duration));
    }
    args.push(
      '-i', resolvedInput,
      '-filter_complex', filterGraph,
      '-c:v', 'libx264',
      '-preset', 'veryfast',
      '-threads', '0',
      '-crf', '22',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      outputPath
    );

    console.log(`Running FFmpeg export: ${ffmpegBin} ${args.join(' ')}`);

    await new Promise<void>((resolve, reject) => {
      const proc = spawn(ffmpegBin, args);
      let stderr = '';
      const timeout = setTimeout(() => {
        try {
          proc.kill();
        } catch {}
        reject(new Error('FFmpeg render timed out after 75s'));
      }, 75000);

      proc.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      proc.on('close', (code) => {
        clearTimeout(timeout);
        if (code === 0) {
          resolve();
        } else {
          console.error('FFmpeg export failed:', stderr);
          reject(new Error(`FFmpeg exited with code ${code}: ${stderr.slice(-500)}`));
        }
      });

      proc.on('error', (err) => {
        reject(err);
      });
    });

    // Cleanup temporary files safely
    if (assPath && fs.existsSync(assPath)) {
      try {
        fs.unlinkSync(assPath);
      } catch (e) {
        console.warn('Could not remove temporary ASS file:', e);
      }
    }
    if (isPreCut && resolvedInput && fs.existsSync(resolvedInput)) {
      try {
        fs.unlinkSync(resolvedInput);
      } catch (e) {
        console.warn('Could not remove temporary pre-cut slice:', e);
      }
    }

    return NextResponse.json({
      success: true,
      downloadUrl: `/exports/${outputFilename}`,
      filename: outputFilename,
      duration,
      startTime,
      endTime,
      cropMode,
    });
  } catch (error: any) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to export video' },
      { status: 500 }
    );
  }
}
