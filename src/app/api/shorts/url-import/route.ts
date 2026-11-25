import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

function getYtDlpPath(): string {
  if (process.env.YTDLP_PATH) return process.env.YTDLP_PATH;
  const userHome = process.env.USERPROFILE || process.env.HOME || 'C:\\Users\\nishant';
  const candidate = path.join(userHome, 'Documents', 'lib', 'ffmpeg', 'ffmpeg-7.0-essentials_build', 'yt-dlp.exe');
  if (fs.existsSync(candidate)) {
    return candidate;
  }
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
    const { url } = body;

    if (!url || typeof url !== 'string' || !url.trim().startsWith('http')) {
      return NextResponse.json({ error: 'Please enter a valid URL (e.g. YouTube, direct video URL)' }, { status: 400 });
    }

    const cleanUrl = url.trim();
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Check if it is a direct media file (e.g. ending in .mp4, .webm, .mov)
    const isDirectMedia = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(cleanUrl);

    if (isDirectMedia) {
      // Direct video download
      const filename = `import_${Date.now()}.mp4`;
      const outputPath = path.join(uploadsDir, filename);

      try {
        const response = await fetch(cleanUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            'Accept': '*/*',
          },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch direct video`);
        const arrayBuffer = await response.arrayBuffer();
        fs.writeFileSync(outputPath, Buffer.from(arrayBuffer));

        return NextResponse.json({
          success: true,
          url: `/uploads/${filename}`,
          title: path.basename(cleanUrl.split('?')[0]),
          sourceType: 'direct-video',
        });
      } catch (err: any) {
        console.warn('Direct fetch failed, falling back to yt-dlp:', err.message);
      }
    }

    // Use yt-dlp for YouTube, Facebook, Instagram, Twitter/X, Vimeo, etc.
    const ytdlpBin = getYtDlpPath();
    const ffmpegDir = getFfmpegDir();
    const outTemplate = path.join(uploadsDir, `import_${Date.now()}_%(id)s.%(ext)s`);

    const args = [
      '--no-playlist',
      '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      '--referer', 'https://www.google.com/',
      '-f', 'bestvideo[ext=mp4][height<=1080]+bestaudio[ext=m4a]/best[ext=mp4]/best',
      '--merge-output-format', 'mp4',
      '--print', 'filename',
      '--print', 'title',
      '--print', 'duration',
      '-o', outTemplate,
    ];

    if (ffmpegDir) {
      args.push('--ffmpeg-location', ffmpegDir);
    }

    args.push(cleanUrl);

    console.log(`Running yt-dlp import: ${ytdlpBin} ${cleanUrl}`);

    const outputLines: string[] = [];
    let stderr = '';

    await new Promise<void>((resolve, reject) => {
      const proc = spawn(ytdlpBin, args);

      proc.stdout.on('data', (data) => {
        const text = data.toString();
        text.split(/\r?\n/).forEach((line: string) => {
          if (line.trim()) outputLines.push(line.trim());
        });
      });

      proc.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      proc.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          console.error('yt-dlp failed:', stderr);
          reject(new Error(`Failed to download video from URL. ${stderr.slice(-300)}`));
        }
      });

      proc.on('error', (err) => {
        reject(err);
      });
    });

    // Parse filename, title, duration from output
    // Last lines usually have the printed fields
    let downloadedFilePath = '';
    let videoTitle = 'Imported Video';
    let duration = 30;

    for (const line of outputLines) {
      if (line.endsWith('.mp4') && fs.existsSync(line)) {
        downloadedFilePath = line;
      } else if (!isNaN(Number(line)) && Number(line) > 0) {
        duration = Number(line);
      } else if (line.length > 2 && !line.includes('\\') && !line.includes('/')) {
        videoTitle = line;
      }
    }

    // If exact path wasn't captured, scan uploads directory for latest file
    if (!downloadedFilePath) {
      const files = fs.readdirSync(uploadsDir)
        .filter(f => f.startsWith('import_') && f.endsWith('.mp4'))
        .map(f => ({ name: f, time: fs.statSync(path.join(uploadsDir, f)).mtimeMs }))
        .sort((a, b) => b.time - a.time);

      if (files.length > 0) {
        downloadedFilePath = path.join(uploadsDir, files[0].name);
      }
    }

    if (!downloadedFilePath || !fs.existsSync(downloadedFilePath)) {
      throw new Error('Downloaded video file could not be found.');
    }

    const relativeUrl = `/uploads/${path.basename(downloadedFilePath)}`;

    return NextResponse.json({
      success: true,
      url: relativeUrl,
      title: videoTitle,
      duration,
      sourceType: 'social-video',
    });
  } catch (error: any) {
    console.error('URL import error:', error);
    return NextResponse.json(
      { error: error?.message || 'Could not import video from URL' },
      { status: 500 }
    );
  }
}
