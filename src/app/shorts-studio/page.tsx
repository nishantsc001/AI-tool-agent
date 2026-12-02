'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Play,
  Pause,
  RotateCcw,
  Scissors,
  Sparkles,
  Download,
  Upload,
  Sliders,
  Eye,
  EyeOff,
  Smartphone,
  Film,
  Check,
  Copy,
  ChevronRight,
  AlertCircle,
  Heart,
  MessageCircle,
  Share2,
  Music,
  Volume2,
  VolumeX,
  Layers,
  Flame,
  ArrowLeft,
  Settings2,
  Clock,
  Link2,
  Globe,
  ArrowDownToLine,
  ExternalLink,
  Send,
  Calendar,
  CheckCircle2,
  X,
  Zap,
} from 'lucide-react';

interface ClipHighlight {
  id: string;
  title: string;
  hook: string;
  startTime: number;
  endTime: number;
  duration: number;
  viralScore: number;
  reason: string;
  suggestedCaptions: Array<{ start: number; end: number; text: string }>;
}

export default function ShortsStudioPage() {
  // Video source state
  const [videoSrc, setVideoSrc] = useState<string>('/demo-podcast.mp4');
  const [videoFileName, setVideoFileName] = useState<string>('demo-podcast.mp4');
  const [duration, setDuration] = useState<number>(30);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Trim range
  const [startTime, setStartTime] = useState<number>(2);
  const [endTime, setEndTime] = useState<number>(22);

  // Framing & Layout
  const [cropMode, setCropMode] = useState<'blur-bg' | 'center-crop' | 'fit'>('blur-bg');
  const [cropOffset, setCropOffset] = useState<number>(0); // -50 to +50 for horizontal camera panning

  // URL Import State
  const [urlInput, setUrlInput] = useState<string>('');
  const [isImportingUrl, setIsImportingUrl] = useState<boolean>(false);
  const [importStatus, setImportStatus] = useState<string>('');
  const [importError, setImportError] = useState<string | null>(null);
  const [sourceMode, setSourceMode] = useState<'url' | 'upload' | 'sample'>('url');
  const [youtubeId, setYoutubeId] = useState<string | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState<string>('');

  // Hooks & Subtitles
  const [hookText, setHookText] = useState<string>('THE #1 SECRET TO VIRAL GROWTH 🚀');
  const [showHook, setShowHook] = useState<boolean>(true);
  const [showSafeZone, setShowSafeZone] = useState<boolean>(true);
  const [subtitlePreset, setSubtitlePreset] = useState<'hormozi' | 'mrbeast' | 'minimal' | 'none'>('hormozi');

  // AI Highlights
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [clips, setClips] = useState<ClipHighlight[]>([]);
  const [activeClipId, setActiveClipId] = useState<string | null>(null);

  // Social Auto-Publish & Approval Workflow State
  const [activeRightTab, setActiveRightTab] = useState<'moments' | 'approval'>('moments');
  const [approvalStatus, setApprovalStatus] = useState<Record<string, 'pending' | 'approved' | 'rejected'>>({});
  const [publishedResults, setPublishedResults] = useState<Record<string, Array<{ platform: string; postUrl: string; status: string; postId?: string }>>>({});
  const [publishModalOpen, setPublishModalOpen] = useState<boolean>(false);
  const [targetClipForPublish, setTargetClipForPublish] = useState<ClipHighlight | null>(null);
  const [publishPlatforms, setPublishPlatforms] = useState<{ instagram: boolean; facebook: boolean; youtube: boolean }>({
    instagram: true,
    facebook: true,
    youtube: true,
  });
  const [publishCaption, setPublishCaption] = useState<string>('');
  const [scheduleMode, setScheduleMode] = useState<'now' | 'schedule'>('now');
  const [scheduleDateTime, setScheduleDateTime] = useState<string>('2026-11-18T20:00');
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [publishStatusMessage, setPublishStatusMessage] = useState<string>('');

  // Export State
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSeconds, setExportSeconds] = useState<number>(0);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);
  const [copiedCommand, setCopiedCommand] = useState<boolean>(false);

  // Set page title for studio route
  useEffect(() => {
    document.title = 'AI Shorts Studio | 9:16 Meta Reels Generator';
  }, []);

  // Real-time export elapsed timer
  useEffect(() => {
    if (!isExporting) {
      setExportSeconds(0);
      return;
    }
    const interval = setInterval(() => {
      setExportSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isExporting]);

  // Video, IFrame and Canvas refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const hasInitialized = useRef<boolean>(false);

  // Synchronize playback between foreground/background video and YouTube player
  const togglePlay = () => {
    if (youtubeId) {
      if (isPlaying) {
        setIsPlaying(false);
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
            '*'
          );
        }
      } else {
        if (currentTime < startTime || currentTime >= endTime) {
          seekTo(startTime);
        }
        setIsPlaying(true);
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
            '*'
          );
        }
      }
      return;
    }

    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      if (bgVideoRef.current) bgVideoRef.current.pause();
      setIsPlaying(false);
    } else {
      // If outside trim bounds, reset to startTime
      if (videoRef.current.currentTime < startTime || videoRef.current.currentTime >= endTime) {
        videoRef.current.currentTime = startTime;
        if (bgVideoRef.current) bgVideoRef.current.currentTime = startTime;
      }
      videoRef.current.play();
      if (bgVideoRef.current) bgVideoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;

    // Loop within trim selection without calling seekTo to prevent recursive timeupdate loops
    if (curr >= endTime) {
      videoRef.current.currentTime = startTime;
      setCurrentTime(startTime);
      if (bgVideoRef.current) bgVideoRef.current.currentTime = startTime;
      return;
    }

    setCurrentTime(Number(curr.toFixed(1)));
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    const dur = videoRef.current.duration;
    if (!isNaN(dur) && dur > 0) {
      setDuration(dur);
      setStartTime(0);
      setEndTime(Math.min(dur, 30));
    }
  };

  const seekTo = (time: number) => {
    const clamped = Math.max(startTime, Math.min(endTime, time));
    setCurrentTime(clamped);

    if (youtubeId) {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'seekTo', args: [clamped, true] }),
          '*'
        );
      }
      return;
    }

    if (videoRef.current && Math.abs(videoRef.current.currentTime - clamped) > 0.05) {
      videoRef.current.currentTime = clamped;
    }
    if (bgVideoRef.current && Math.abs(bgVideoRef.current.currentTime - clamped) > 0.05) {
      bgVideoRef.current.currentTime = clamped;
    }
  };

  // High-precision playback ticker: keeps YouTube iframe preview timeline in sync
  useEffect(() => {
    if (!isPlaying) return;

    // For local HTML5 video, onTimeUpdate handles progress smoothly without double-updating
    if (!youtubeId) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1;
        if (next >= endTime) {
          if (iframeRef.current?.contentWindow) {
            iframeRef.current.contentWindow.postMessage(
              JSON.stringify({ event: 'command', func: 'seekTo', args: [startTime, true] }),
              '*'
            );
          }
          return startTime;
        }
        return Number(next.toFixed(1));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, startTime, endTime, youtubeId]);

  // Listen to postMessage from YouTube player if user clicks play/pause in YouTube iframe
  useEffect(() => {
    const handleWindowMessage = (event: MessageEvent) => {
      try {
        if (typeof event.data === 'string') {
          const data = JSON.parse(event.data);
          if (data.event === 'infoDelivery' && data.info) {
            if (data.info.playerState === 1) {
              setIsPlaying((prev) => (prev ? prev : true));
            } else if (data.info.playerState === 2) {
              setIsPlaying((prev) => (!prev ? prev : false));
            }
          }
        }
      } catch {
        // ignore non-json messages
      }
    };

    window.addEventListener('message', handleWindowMessage);
    return () => window.removeEventListener('message', handleWindowMessage);
  }, []);

  // Upload custom video
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset YouTube mode when uploading local file
    setYoutubeId(null);
    setYoutubeUrl('');

    // Direct object URL for instant preview
    const localUrl = URL.createObjectURL(file);
    setVideoSrc(localUrl);
    setVideoFileName(file.name);
    setExportedUrl(null);

    // Also upload in background so FFmpeg backend can process it
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/shorts/upload', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        // Server URL for FFmpeg
        setVideoFileName(data.url);
      }
    } catch (err) {
      console.warn('Background upload failed, will export via client stream if needed', err);
    }
  };

  // Import from URL (YouTube, FB, Instagram, direct MP4)
  const handleImportUrl = async (targetUrl?: string) => {
    const raw = targetUrl || urlInput;
    if (!raw || !raw.trim().startsWith('http')) {
      setImportError('Please enter a valid HTTP/HTTPS video URL.');
      return;
    }

    const clean = raw.trim();
    setIsImportingUrl(true);
    setImportError(null);

    // 1. YouTube specific handler
    const isYouTube = clean.includes('youtube.com') || clean.includes('youtu.be');
    if (isYouTube) {
      setImportStatus('Extracting YouTube metadata & generating AI viral clips...');

      try {
        const res = await fetch('/api/shorts/youtube-clips', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: clean }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to analyze YouTube video');

        setYoutubeId(data.videoId);
        setYoutubeUrl(data.youtubeUrl);
        setVideoFileName(data.title);
        setVideoSrc(data.youtubeUrl);
        setDuration(data.duration);
        setExportedUrl(null);

        if (data.clips && data.clips.length > 0) {
          setClips(data.clips);
          applyClip(data.clips[0]);
        }

        const mins = Math.floor(data.duration / 60);
        const secs = Math.floor(data.duration % 60);
        setImportStatus(`Loaded "${data.title}" (${mins}m ${secs}s) with ${data.clips.length} AI viral clips!`);
        setTimeout(() => setImportStatus(''), 5000);
        return;
      } catch (err: any) {
        console.error('YouTube import error:', err);
        setImportError(err.message || 'Could not load YouTube video');
        return;
      } finally {
        setIsImportingUrl(false);
      }
    }

    // 2. Direct MP4 or other social video URL
    setYoutubeId(null);
    setYoutubeUrl('');
    setImportStatus('Extracting video stream via yt-dlp & FFmpeg...');

    try {
      const res = await fetch('/api/shorts/url-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clean }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to download video from URL');

      setVideoSrc(data.url);
      setVideoFileName(data.url);
      setExportedUrl(null);

      if (data.duration && data.duration > 0) {
        setDuration(data.duration);
        setStartTime(0);
        setEndTime(Math.min(data.duration, 30));
      }

      setImportStatus(`Successfully loaded: ${data.title || 'Video'}`);
      setTimeout(() => setImportStatus(''), 4000);
    } catch (err: any) {
      console.error('URL import error:', err);
      setImportError(err.message || 'Could not import video from URL.');
    } finally {
      setIsImportingUrl(false);
    }
  };

  // Analyze video with AI highlights
  const handleAnalyzeClips = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/shorts/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoTitle: videoFileName,
          totalDuration: duration,
        }),
      });
      const data = await res.json();
      if (data.clips && data.clips.length > 0) {
        setClips(data.clips);
        applyClip(data.clips[0]);
      }
    } catch (err) {
      console.error('Error analyzing clips:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Automatically analyze initial clips on load once
  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      handleAnalyzeClips();
    }
  }, []);

  // Snap to a detected clip
  const applyClip = (clip: ClipHighlight) => {
    setActiveClipId(clip.id);
    setStartTime(clip.startTime);
    setEndTime(clip.endTime);
    setHookText(clip.hook.toUpperCase());
    seekTo(clip.startTime);
  };

  // Quick duration presets
  const handleDurationPreset = (targetSec: number) => {
    const newEnd = Math.min(duration, startTime + targetSec);
    setEndTime(Number(newEnd.toFixed(1)));
  };

  // Active kinetic subtitle generation based on current time
  const getCurrentCaption = () => {
    if (subtitlePreset === 'none') return null;

    // 1. Check if active clip has suggested captions matching current time
    const activeClip = clips.find((c) => c.id === activeClipId);
    let phrase = '';
    let startSec = startTime;
    let endSec = startTime + 2.6;

    if (activeClip && activeClip.suggestedCaptions && activeClip.suggestedCaptions.length > 0) {
      const found = activeClip.suggestedCaptions.find(
        (cap) => currentTime >= cap.start && currentTime < cap.end
      );
      if (found) {
        phrase = found.text;
        startSec = found.start;
        endSec = found.end;
      }
    }

    // 2. Fallback: cycle thematic high-energy hook phrases if outside predefined range
    if (!phrase) {
      const fallbackPhrases = [
        hookText || 'VIRAL REEL PREVIEW',
        'WATCH THIS CAREFULLY',
        'THE ENTIRE GAME SHIFTED',
        'ABSOLUTE MASTERCLASS',
        'THE MOST CRUCIAL MOMENT',
        'THIS CHANGES EVERYTHING',
        'PAY CLOSE ATTENTION NOW',
        'LIKE AND SAVE THIS REEL',
      ];
      const elapsed = Math.max(0, currentTime - startTime);
      const idx = Math.floor(elapsed / 2.6) % fallbackPhrases.length;
      phrase = fallbackPhrases[idx];
      startSec = startTime + Math.floor(elapsed / 2.6) * 2.6;
      endSec = startSec + 2.6;
    }

    // 3. Extract word-level kinetic highlight
    const words = phrase.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return null;

    const segDuration = Math.max(0.4, endSec - startSec);
    const progress = Math.max(0, Math.min(segDuration, currentTime - startSec));
    const wordIndex = Math.min(
      words.length - 1,
      Math.floor((progress / segDuration) * words.length)
    );

    const prevWords = words.slice(0, wordIndex).join(' ');
    const activeWord = words[wordIndex] || '';
    const nextWords = words.slice(wordIndex + 1).join(' ');

    return { prevWords, activeWord, nextWords, fullPhrase: phrase };
  };

  // Run FFmpeg Export via API
  const handleExportFfmpeg = async () => {
    setIsExporting(true);
    setExportProgress(
      youtubeId
        ? 'Downloading selected YouTube section & rendering 9:16 vertical Reel...'
        : 'Processing 9:16 layout & high-definition render...'
    );
    setExportedUrl(null);

    const videoPathToExport =
      youtubeUrl ||
      (youtubeId
        ? `https://www.youtube.com/watch?v=${youtubeId}`
        : videoFileName.startsWith('/uploads') || videoFileName.startsWith('/demo')
        ? videoFileName
        : '/demo-podcast.mp4');

    const activeClip = clips.find((c) => c.id === activeClipId) || clips[0];
    const captionsToExport = activeClip?.suggestedCaptions || [];

    try {
      const res = await fetch('/api/shorts/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoPath: videoPathToExport,
          startTime,
          endTime,
          cropMode,
          cropOffset,
          hookText: showHook ? hookText : '',
          showHook,
          subtitlePreset,
          captions: captionsToExport,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Export failed');

      setExportedUrl(data.downloadUrl);
      setExportProgress('Rendering complete! Ready to upload to Instagram & FB.');
    } catch (err: any) {
      alert(`Export error: ${err.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  // Auto-generate high-reach viral caption with hashtags
  const generateViralCaption = (clip: ClipHighlight) => {
    return `🔥 ${clip.hook.toUpperCase()}\n\n${clip.reason}\n\nDid this moment catch you off guard? Let us know your take below! 👇\n\n#shorts #reels #viral #trending #fyp #contentcreator`;
  };

  // Open Approval & Dispatch Modal for a specific clip
  const handleOpenPublishModal = (clip: ClipHighlight) => {
    setTargetClipForPublish(clip);
    setPublishCaption(generateViralCaption(clip));
    setPublishStatusMessage('');
    setPublishModalOpen(true);
  };

  // Execute one-click multi-platform publishing
  const handleExecutePublish = async () => {
    if (!targetClipForPublish) return;
    const clip = targetClipForPublish;
    setIsPublishing(true);
    setPublishStatusMessage('Checking 9:16 vertical render status...');

    try {
      let finalVideoUrl = exportedUrl;

      // If video has not been rendered yet, trigger FFmpeg export automatically
      if (!finalVideoUrl) {
        setPublishStatusMessage('Rendering 1080x1920 MP4 with burned-in hook & subtitles...');
        const videoSource =
          youtubeUrl ||
          (youtubeId
            ? `https://www.youtube.com/watch?v=${youtubeId}`
            : videoFileName.startsWith('/uploads') || videoFileName.startsWith('/demo')
            ? videoFileName
            : '/demo-podcast.mp4');

        const exportRes = await fetch('/api/shorts/export', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            videoPath: videoSource,
            startTime: clip.startTime,
            endTime: clip.endTime,
            cropMode,
            cropOffset,
            hookText: showHook ? clip.hook.toUpperCase() : '',
            showHook,
            subtitlePreset,
            captions: clip.suggestedCaptions || [],
          }),
        });

        const exportData = await exportRes.json();
        if (!exportRes.ok) throw new Error(exportData.error || 'Failed to render 9:16 video');
        finalVideoUrl = exportData.downloadUrl;
        setExportedUrl(exportData.downloadUrl);
      }

      setPublishStatusMessage('Authenticating & dispatching to selected platforms...');

      const publishRes = await fetch('/api/shorts/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clipId: clip.id,
          videoPath: finalVideoUrl,
          title: clip.title,
          caption: publishCaption,
          platforms: publishPlatforms,
          scheduleTime: scheduleMode === 'schedule' ? scheduleDateTime : null,
        }),
      });

      const publishData = await publishRes.json();
      if (!publishRes.ok) throw new Error(publishData.error || 'Failed to dispatch posts');

      // Update approval state & published URLs
      setApprovalStatus((prev) => ({ ...prev, [clip.id]: 'approved' }));
      setPublishedResults((prev) => ({ ...prev, [clip.id]: publishData.results }));

      setPublishStatusMessage(
        scheduleMode === 'schedule'
          ? `✅ Successfully scheduled for ${new Date(scheduleDateTime).toLocaleString()}`
          : '🚀 Successfully published live across selected platforms!'
      );
    } catch (err: any) {
      alert(`Publishing error: ${err.message}`);
      setPublishStatusMessage(`Error: ${err.message}`);
    } finally {
      setIsPublishing(false);
    }
  };

  // Generate FFmpeg command string
  const getFfmpegCommand = () => {
    const dur = (endTime - startTime).toFixed(1);
    let filter = '';
    if (cropMode === 'blur-bg') {
      filter = 'split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:5[bg];[b]scale=1080:-1[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2';
    } else if (cropMode === 'center-crop') {
      const ratio = (0.5 + cropOffset / 100).toFixed(2);
      filter = `scale=-1:1920,crop=1080:1920:(in_w-1080)*${ratio}:0`;
    } else {
      filter = 'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(1080-iw)/2:(1920-ih)/2:black';
    }

    return `ffmpeg -ss ${startTime.toFixed(1)} -t ${dur} -i "${videoFileName}" -filter_complex "${filter}" -c:v libx264 -preset fast -crf 20 -c:a aac -b:a 192k "reel_output.mp4"`;
  };

  const copyFfmpegCommand = () => {
    navigator.clipboard.writeText(getFfmpegCommand());
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const captionData = getCurrentCaption();
  const selectedDuration = Math.max(0, endTime - startTime).toFixed(1);

  return (
    <div className="h-screen bg-[#0D0F12] text-[#F3F4F6] font-sans flex flex-col overflow-hidden selection:bg-[#2563EB]">
      {/* Top Navigation Bar */}
      <header className="h-14 shrink-0 border-b border-[#232730] bg-[#14171D]/90 backdrop-blur-md px-6 py-2.5 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
          <div className="h-4 w-px bg-[#232730]" />
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-[#2563EB] to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm tracking-tight text-white">AI Shorts Studio</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  9:16 Meta Reels Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1E26] border border-[#232730] text-xs font-mono text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            yt-dlp & FFmpeg Ready
          </div>

          <button
            onClick={() => setSourceMode('url')}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition ${
              sourceMode === 'url'
                ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                : 'bg-[#1A1E26] hover:bg-[#232730] border-[#333945] text-neutral-300'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            From URL
          </button>

          <button
            onClick={() => {
              setSourceMode('upload');
              fileInputRef.current?.click();
            }}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md bg-[#1A1E26] hover:bg-[#232730] border border-[#333945] text-neutral-300 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload File
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="video/mp4,video/webm,video/quicktime"
            className="hidden"
          />

          <button
            onClick={handleExportFfmpeg}
            disabled={isExporting}
            className="flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-md bg-[#2563EB] hover:bg-blue-600 active:scale-95 text-white transition shadow-lg shadow-blue-500/25 disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Rendering ({exportSeconds}s)...
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                Export 9:16 Reel
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Studio Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        {/* Left Column: Timeline & Editor Controls (4 cols) */}
        <aside className="lg:col-span-4 h-full border-r border-[#232730] bg-[#101318] p-5 overflow-y-auto space-y-6">
          {/* Source video information & Source Mode Switcher */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-blue-400" /> Source Media
              </span>
              <span className="text-xs font-mono text-neutral-400">{duration.toFixed(1)}s Total</span>
            </div>

            {/* Source Mode Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-[#101318] p-1 rounded-md border border-[#232730]">
              <button
                onClick={() => setSourceMode('url')}
                className={`text-[11px] font-mono py-1 rounded transition flex items-center justify-center gap-1.5 ${
                  sourceMode === 'url'
                    ? 'bg-[#2563EB] text-white font-semibold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Link2 className="w-3 h-3" />
                Video URL
              </button>
              <button
                onClick={() => {
                  setSourceMode('upload');
                  fileInputRef.current?.click();
                }}
                className={`text-[11px] font-mono py-1 rounded transition flex items-center justify-center gap-1.5 ${
                  sourceMode === 'upload'
                    ? 'bg-[#2563EB] text-white font-semibold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Upload className="w-3 h-3" />
                Upload File
              </button>
              <button
                onClick={() => {
                  setSourceMode('sample');
                  setYoutubeId(null);
                  setYoutubeUrl('');
                  setVideoSrc('/demo-podcast.mp4');
                  setVideoFileName('demo-podcast.mp4');
                }}
                className={`text-[11px] font-mono py-1 rounded transition flex items-center justify-center gap-1.5 ${
                  sourceMode === 'sample'
                    ? 'bg-[#2563EB] text-white font-semibold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Film className="w-3 h-3" />
                Sample Demo
              </button>
            </div>

            {/* URL Input Form */}
            {sourceMode === 'url' && (
              <div className="space-y-2 pt-1">
                <label className="text-[11px] font-mono text-neutral-400 block">
                  YouTube / Facebook / Instagram / Direct MP4 URL
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Globe className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-2.5" />
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleImportUrl();
                      }}
                      placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                      className="w-full bg-[#101318] border border-[#232730] rounded pl-8 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                  <button
                    onClick={() => handleImportUrl()}
                    disabled={isImportingUrl || !urlInput.trim()}
                    className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-blue-600 disabled:opacity-50 text-white rounded text-xs font-semibold flex items-center gap-1.5 transition shrink-0 shadow-md shadow-blue-500/20"
                  >
                    {isImportingUrl ? (
                      <>
                        <span className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <ArrowDownToLine className="w-3 h-3" />
                        Load & Analyze
                      </>
                    )}
                  </button>
                </div>

                {/* Quick Sample Links */}
                <div className="flex items-center gap-1.5 pt-1 text-[10px] text-neutral-400 font-mono flex-wrap">
                  <span>Quick Test:</span>
                  <button
                    onClick={() => {
                      const testUrl = 'https://youtu.be/Ce_WiVLs-u8';
                      setUrlInput(testUrl);
                      handleImportUrl(testUrl);
                    }}
                    className="px-2 py-0.5 rounded bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/40 text-blue-300 font-medium"
                  >
                    🏏 Australia v England ODI
                  </button>
                  <button
                    onClick={() => {
                      const testUrl = 'https://raw.githubusercontent.com/intel-iot-devkit/sample-videos/master/head-pose-face-detection-female-and-male.mp4';
                      setUrlInput(testUrl);
                      handleImportUrl(testUrl);
                    }}
                    className="px-2 py-0.5 rounded bg-[#1A1E26] hover:bg-[#232730] border border-[#232730] text-neutral-300"
                  >
                    Direct MP4
                  </button>
                </div>

                {/* Import Status / Errors */}
                {isImportingUrl && (
                  <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/20 text-[11px] font-mono text-blue-300 flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-blue-400/20 border-t-blue-400 rounded-full animate-spin shrink-0" />
                    <span>{importStatus}</span>
                  </div>
                )}

                {importStatus && !isImportingUrl && (
                  <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
                    <Check className="w-3 h-3 shrink-0" />
                    <span className="truncate">{importStatus}</span>
                  </div>
                )}

                {importError && (
                  <div className="p-2.5 rounded bg-red-500/10 border border-red-500/20 text-[11px] font-mono text-red-300 flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span className="break-all">{importError}</span>
                  </div>
                )}
              </div>
            )}

            {/* Currently Active Media Name */}
            <div className="pt-1 border-t border-[#232730]/60 flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono text-[11px]">Active Video:</span>
              <span className="font-medium text-neutral-200 truncate max-w-[200px]" title={videoFileName}>
                {videoFileName}
              </span>
            </div>
          </div>

          {/* Timeline & Trimming Section */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-amber-400" /> Trimmer & Duration
              </span>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {selectedDuration}s Clip
              </span>
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-neutral-400 font-mono">Snap:</span>
              {[15, 30, 45, 60].map((sec) => (
                <button
                  key={sec}
                  onClick={() => handleDurationPreset(sec)}
                  className={`text-xs px-2.5 py-1 rounded font-mono transition border ${
                    Math.abs(Number(selectedDuration) - sec) < 1
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-[#1A1E26] border-[#232730] text-neutral-300 hover:bg-[#232730]'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>

            {/* Start and End controls */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Start Time (sec)</label>
                <div className="flex items-center gap-1.5 bg-[#101318] border border-[#232730] rounded px-2.5 py-1.5">
                  <Clock className="w-3 h-3 text-neutral-400" />
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max={endTime - 1}
                    value={startTime}
                    onChange={(e) => {
                      const val = Math.max(0, parseFloat(e.target.value) || 0);
                      setStartTime(val);
                      seekTo(val);
                    }}
                    className="w-full bg-transparent text-sm font-mono text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">End Time (sec)</label>
                <div className="flex items-center gap-1.5 bg-[#101318] border border-[#232730] rounded px-2.5 py-1.5">
                  <Clock className="w-3 h-3 text-neutral-400" />
                  <input
                    type="number"
                    step="0.5"
                    min={startTime + 1}
                    max={duration}
                    value={endTime}
                    onChange={(e) => {
                      const val = Math.min(duration, parseFloat(e.target.value) || startTime + 1);
                      setEndTime(val);
                    }}
                    className="w-full bg-transparent text-sm font-mono text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Current Scrub slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                <span>Scrubber: {currentTime.toFixed(1)}s</span>
                <span>Bounds: {startTime.toFixed(1)}s – {endTime.toFixed(1)}s</span>
              </div>
              <input
                type="range"
                min={startTime}
                max={endTime}
                step="0.1"
                value={Math.min(Math.max(currentTime, startTime), endTime)}
                onChange={(e) => seekTo(parseFloat(e.target.value))}
                className="w-full accent-blue-500 h-1.5 bg-[#232730] rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* 9:16 Reframe & Layout */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-3">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" /> 9:16 Reframe Layout
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setCropMode('blur-bg')}
                className={`p-2.5 rounded-lg border text-left transition ${
                  cropMode === 'blur-bg'
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-[#232730] bg-[#1A1E26] text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-semibold">Blur Background</div>
                <div className="text-[10px] text-neutral-400 mt-0.5">Opus / Viral standard</div>
              </button>

              <button
                onClick={() => setCropMode('center-crop')}
                className={`p-2.5 rounded-lg border text-left transition ${
                  cropMode === 'center-crop'
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-[#232730] bg-[#1A1E26] text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-semibold">Center Crop</div>
                <div className="text-[10px] text-neutral-400 mt-0.5">Full portrait screen</div>
              </button>

              <button
                onClick={() => setCropMode('fit')}
                className={`p-2.5 rounded-lg border text-left transition ${
                  cropMode === 'fit'
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-[#232730] bg-[#1A1E26] text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-semibold">Fit / Letterbox</div>
                <div className="text-[10px] text-neutral-400 mt-0.5">Top/bottom banner room</div>
              </button>
            </div>

            {cropMode === 'center-crop' && (
              <div className="pt-2 space-y-1.5">
                <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                  <span>Horizontal Camera Pan</span>
                  <span>{cropOffset > 0 ? `+${cropOffset}%` : `${cropOffset}%`}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={cropOffset}
                  onChange={(e) => setCropOffset(parseInt(e.target.value))}
                  className="w-full accent-cyan-500 h-1.5 bg-[#232730] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                  <span>Left Speaker</span>
                  <span>Center</span>
                  <span>Right Speaker</span>
                </div>
              </div>
            )}
          </div>

          {/* Hooks & Dynamic Captions */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-3">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Hook Banner & Subtitles
            </span>

            {/* Top Hook Banner */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono text-neutral-400">Top Hook Headline</label>
                <button
                  onClick={() => setShowHook(!showHook)}
                  className="text-[10px] font-mono text-blue-400 hover:underline"
                >
                  {showHook ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <input
                type="text"
                value={hookText}
                onChange={(e) => setHookText(e.target.value)}
                placeholder="E.g. NEVER DO THIS WHEN CODING ❌"
                className="w-full bg-[#101318] border border-[#232730] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
              />

              {/* Quick Hook Templates */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  '🔥 THE UNTOLD TRUTH',
                  '❌ NEVER DO THIS',
                  '🚀 THE #1 SECRET',
                  '🤯 WATCH THIS CAREFULLY',
                  '⚡ GAME CHANGING MOMENT',
                ].map((tpl) => (
                  <button
                    key={tpl}
                    onClick={() => setHookText(tpl)}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#101318] hover:bg-[#1A1E26] border border-[#232730] hover:border-amber-400/40 text-neutral-300 hover:text-amber-300 transition"
                  >
                    {tpl}
                  </button>
                ))}
              </div>
            </div>

            {/* Subtitle Presets */}
            <div className="space-y-1.5 pt-1">
              <label className="text-[11px] font-mono text-neutral-400">Subtitle Animation Style</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'hormozi', name: 'Hormozi', desc: 'Yellow bold punch' },
                  { id: 'mrbeast', name: 'MrBeast', desc: 'Neon green pop' },
                  { id: 'none', name: 'Off', desc: 'No subtitles' },
                ].map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSubtitlePreset(preset.id as any)}
                    className={`p-2 rounded border text-left transition ${
                      subtitlePreset === preset.id
                        ? 'border-purple-500 bg-purple-500/10 text-white'
                        : 'border-[#232730] bg-[#1A1E26] text-neutral-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-semibold">{preset.name}</div>
                    <div className="text-[9px] text-neutral-400">{preset.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center Column: Live 9:16 Reel Simulator Phone (5 cols) */}
        <main className="lg:col-span-5 h-full flex flex-col items-center justify-center p-4 sm:p-6 bg-[#0D0F12] relative overflow-y-auto">
          {/* Controls bar above phone */}
          <div className="w-full max-w-[340px] flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSafeZone(!showSafeZone)}
                className={`text-xs px-2.5 py-1 rounded-md border flex items-center gap-1.5 transition ${
                  showSafeZone
                    ? 'bg-blue-500/10 border-blue-500 text-blue-400'
                    : 'bg-[#14171D] border-[#232730] text-neutral-400'
                }`}
              >
                {showSafeZone ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                Meta Safe Zone
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 rounded-md bg-[#14171D] border border-[#232730] text-neutral-400 hover:text-white transition"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-blue-400" />}
              </button>
              <button
                onClick={() => seekTo(startTime)}
                className="p-1.5 rounded-md bg-[#14171D] border border-[#232730] text-neutral-400 hover:text-white transition"
                title="Rewind to clip start"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 9:16 Smartphone Mockup Canvas */}
          <div className="relative w-[320px] h-[568px] sm:w-[340px] sm:h-[604px] bg-black rounded-[36px] border-[6px] border-[#232730] shadow-2xl overflow-hidden flex flex-col items-center justify-center select-none">
            {/* Phone Notch / Dynamic Island */}
            <div className="absolute top-2.5 z-40 w-24 h-4 bg-black rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
            </div>

            {/* Background Layer (for Blur-Background Mode) */}
            {cropMode === 'blur-bg' && (
              youtubeId ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                  alt="YouTube blur background"
                  className="absolute inset-0 w-full h-full object-cover filter blur-xl scale-125 opacity-70 pointer-events-none"
                />
              ) : (
                <video
                  ref={bgVideoRef}
                  src={videoSrc}
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover filter blur-xl scale-125 opacity-70"
                />
              )
            )}

            {/* Foreground Video Element */}
            <div
              className={`relative z-10 w-full flex items-center justify-center overflow-hidden ${
                cropMode === 'blur-bg'
                  ? 'h-[200px] sm:h-[210px] shadow-2xl border-y border-white/10'
                  : cropMode === 'center-crop'
                  ? 'h-full w-full'
                  : 'h-[200px] sm:h-[210px]'
              }`}
            >
              {youtubeId ? (
                <iframe
                  ref={iframeRef}
                  key={`${youtubeId}-${startTime}-${endTime}`}
                  src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&start=${Math.floor(currentTime || startTime)}&end=${Math.floor(endTime)}&controls=1&modestbranding=1&rel=0`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 pointer-events-auto"
                />
              ) : (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  muted={isMuted}
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  style={{
                    objectFit: cropMode === 'center-crop' ? 'cover' : 'contain',
                    objectPosition: `${50 + cropOffset}% center`,
                    width: '100%',
                    height: '100%',
                  }}
                />
              )}
            </div>

            {/* Play/Pause Overlay Hitbox */}
            <button
              onClick={togglePlay}
              className={`absolute inset-0 z-20 flex items-center justify-center group focus:outline-none ${
                isPlaying ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {!isPlaying && (
                <div className="w-14 h-14 rounded-full bg-black/70 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition cursor-pointer">
                  <Play className="w-6 h-6 ml-0.5 fill-white text-white" />
                </div>
              )}
            </button>

            {/* Top Hook Banner */}
            {showHook && hookText.trim().length > 0 && (
              <div className="absolute top-12 z-30 left-3 right-3 text-center pointer-events-none">
                <div className="inline-block bg-black/85 backdrop-blur-md border-2 border-amber-400/80 rounded-xl px-3.5 py-1.5 shadow-[0_4px_24px_rgba(245,158,11,0.35)]">
                  <span className="text-xs font-black tracking-wide text-amber-300 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {hookText}
                  </span>
                </div>
              </div>
            )}

            {/* Dynamic Kinetic Subtitles Overlay */}
            {subtitlePreset !== 'none' && captionData && (
              <div className="absolute bottom-24 z-30 left-3 right-3 text-center pointer-events-none">
                <div className="inline-block bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.8)] transition-all">
                  {captionData.prevWords && (
                    <span className="text-xs font-extrabold text-white/80 uppercase mr-1.5 tracking-tight">
                      {captionData.prevWords}
                    </span>
                  )}
                  <span
                    className={`inline-block text-xs sm:text-sm font-black uppercase px-2 py-0.5 rounded-md shadow-md transition-all scale-105 ${
                      subtitlePreset === 'hormozi'
                        ? 'bg-[#FACC15] text-black font-extrabold'
                        : 'bg-[#22C55E] text-black font-extrabold'
                    }`}
                  >
                    {captionData.activeWord}
                  </span>
                  {captionData.nextWords && (
                    <span className="text-xs font-extrabold text-white/80 uppercase ml-1.5 tracking-tight">
                      {captionData.nextWords}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Instagram / Facebook Reels Safe Zone UI Overlay */}
            {showSafeZone && (
              <div className="absolute inset-0 z-30 pointer-events-none p-4 flex flex-col justify-between">
                {/* Header safe area guide */}
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-3">
                  <span>Reels</span>
                  <span className="bg-red-500/20 text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded text-[9px]">
                    Safe Zone Preview
                  </span>
                </div>

                {/* Right hand buttons (Heart, Comment, Share) */}
                <div className="self-end flex flex-col items-center gap-3.5 mb-12 text-white/90">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <Heart className="w-4 h-4 fill-white" />
                    </div>
                    <span className="text-[10px] font-bold mt-0.5">48.2K</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold mt-0.5">1,249</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <Share2 className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold mt-0.5">Share</span>
                  </div>

                  <div className="w-7 h-7 rounded-full border-2 border-white/80 bg-neutral-800 animate-spin flex items-center justify-center">
                    <Music className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>

                {/* Bottom author and audio title */}
                <div className="space-y-1 mb-2 pr-12 text-white/90">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <span>@yourchannel</span>
                    <span className="text-[10px] px-1.5 py-0.2 bg-white/20 rounded-full font-normal">Follow</span>
                  </div>
                  <p className="text-[10px] text-white/80 line-clamp-1">
                    Turn long videos into viral reels automatically #shorts #viral
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick playback control pills under phone */}
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-[#14171D] border border-[#232730] text-neutral-300 hover:text-white hover:border-[#333945] transition"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {isPlaying ? 'Pause' : 'Play Preview'}
            </button>
            <span className="text-xs font-mono text-neutral-400">
              {currentTime.toFixed(1)}s / {endTime.toFixed(1)}s
            </span>
          </div>
        </main>

        {/* Right Column: AI Highlights, Approval & Dispatch (3 cols) */}
        <aside className="lg:col-span-3 h-full border-l border-[#232730] bg-[#101318] p-5 overflow-y-auto space-y-6 pb-28">
          {/* Studio Tab Switcher: Viral Moments vs Approval Queue */}
          <div className="grid grid-cols-2 gap-1 bg-[#14171D] p-1 rounded-lg border border-[#232730]">
            <button
              onClick={() => setActiveRightTab('moments')}
              className={`py-1.5 text-xs font-semibold rounded-md transition flex items-center justify-center gap-1.5 ${
                activeRightTab === 'moments'
                  ? 'bg-[#2563EB] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-red-400" />
              Viral Clips ({clips.length})
            </button>
            <button
              onClick={() => setActiveRightTab('approval')}
              className={`py-1.5 text-xs font-semibold rounded-md transition flex items-center justify-center gap-1.5 ${
                activeRightTab === 'approval'
                  ? 'bg-[#2563EB] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Send className="w-3.5 h-3.5 text-cyan-400" />
              Approval Queue ({Object.keys(approvalStatus).filter((k) => approvalStatus[k] === 'approved').length})
            </button>
          </div>

          {/* TAB 1: Viral Moments Explorer */}
          {activeRightTab === 'moments' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-red-400" /> AI Viral Moments
                </span>
                <button
                  onClick={handleAnalyzeClips}
                  disabled={isAnalyzing}
                  className="text-[10px] font-mono text-blue-400 hover:text-blue-300 disabled:opacity-50 flex items-center gap-1"
                >
                  {isAnalyzing ? 'Scanning...' : 'Re-scan'}
                </button>
              </div>

              <div className="space-y-2.5">
                {clips.map((clip) => {
                  const isActive = clip.id === activeClipId;
                  const isPublished = Boolean(publishedResults[clip.id]);
                  const isApproved = approvalStatus[clip.id] === 'approved';

                  return (
                    <div
                      key={clip.id}
                      className={`p-3 rounded-lg border transition ${
                        isActive
                          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10'
                          : 'border-[#232730] bg-[#14171D] hover:border-[#333945]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          onClick={() => applyClip(clip)}
                          className="text-xs font-bold text-white truncate max-w-[150px] cursor-pointer hover:underline"
                        >
                          {clip.title}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {clip.viralScore}% Viral
                          </span>
                        </div>
                      </div>

                      {/* Approval Status Badge */}
                      <div className="mb-1.5 flex items-center gap-1.5">
                        {isPublished ? (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" /> Published Live
                          </span>
                        ) : isApproved ? (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Approved
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" /> Awaiting Review
                          </span>
                        )}
                      </div>

                      <p
                        onClick={() => applyClip(clip)}
                        className="text-[11px] text-neutral-400 line-clamp-2 italic mb-2.5 cursor-pointer"
                      >
                        &quot;{clip.hook}&quot;
                      </p>

                      {/* Published Direct Links if available */}
                      {isPublished && publishedResults[clip.id] && (
                        <div className="mb-2 p-2 rounded bg-emerald-950/40 border border-emerald-800/40 space-y-1">
                          <span className="text-[10px] font-mono text-emerald-400 font-bold block">
                            Live Posts:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {publishedResults[clip.id].map((res, i) => (
                              <a
                                key={i}
                                href={res.postUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#101318] hover:bg-[#1A1E26] text-neutral-200 border border-emerald-500/30 flex items-center gap-1"
                              >
                                {res.platform === 'instagram' && '📸 IG'}
                                {res.platform === 'facebook' && '👤 FB'}
                                {res.platform === 'youtube' && '▶️ YT'}
                                <ExternalLink className="w-2.5 h-2.5 text-neutral-400" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 pt-1 border-t border-[#232730]/60">
                        <span onClick={() => applyClip(clip)} className="cursor-pointer">
                          {clip.startTime.toFixed(1)}s – {clip.endTime.toFixed(1)}s
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => applyClip(clip)}
                            className="text-blue-400 hover:text-blue-300 font-semibold"
                          >
                            {isActive ? 'Previewing' : 'Preview'}
                          </button>
                          <button
                            onClick={() => handleOpenPublishModal(clip)}
                            className="px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-1 shadow-sm transition"
                          >
                            <Send className="w-2.5 h-2.5" />
                            Approve & Post
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Human-in-the-Loop Approval & Social Dispatch Hub */}
          {activeRightTab === 'approval' && (
            <div className="space-y-4">
              <div className="bg-[#14171D] p-3 rounded-lg border border-[#232730] space-y-2">
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> Automated Social Dispatcher
                </span>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  Review generated clips, approve high-performing moments, and publish or schedule across Meta and YouTube in 1 click.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[10px] font-mono text-neutral-300">
                  <span className="px-1.5 py-0.5 rounded bg-[#101318] border border-[#232730]">📸 Instagram Reels</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#101318] border border-[#232730]">👤 Facebook Reels</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#101318] border border-[#232730]">▶️ YouTube Shorts</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {clips.map((clip) => {
                  const isApproved = approvalStatus[clip.id] === 'approved';
                  const isPublished = Boolean(publishedResults[clip.id]);

                  return (
                    <div
                      key={clip.id}
                      className="p-3 bg-[#14171D] rounded-lg border border-[#232730] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white truncate max-w-[170px]">
                          {clip.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {clip.duration.toFixed(0)}s
                        </span>
                      </div>

                      <div className="bg-[#101318] p-2 rounded text-[10px] text-neutral-300 font-mono line-clamp-3 border border-[#232730]">
                        {generateViralCaption(clip)}
                      </div>

                      {isPublished && publishedResults[clip.id] ? (
                        <div className="p-2 rounded bg-emerald-950/40 border border-emerald-800/40 space-y-1">
                          <span className="text-[10px] font-mono text-emerald-400 font-bold block">
                            Published to Channels:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {publishedResults[clip.id].map((res, i) => (
                              <a
                                key={i}
                                href={res.postUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#101318] text-neutral-200 border border-emerald-500/30 flex items-center gap-1 hover:text-white"
                              >
                                {res.platform === 'instagram' && '📸 Instagram'}
                                {res.platform === 'facebook' && '👤 Facebook'}
                                {res.platform === 'youtube' && '▶️ YouTube'}
                                <ExternalLink className="w-2.5 h-2.5 text-neutral-400" />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between pt-1">
                          <button
                            onClick={() => applyClip(clip)}
                            className="text-[11px] font-mono text-neutral-400 hover:text-white"
                          >
                            Preview Clip
                          </button>
                          <button
                            onClick={() => handleOpenPublishModal(clip)}
                            className="px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded text-xs font-semibold flex items-center gap-1.5 shadow transition"
                          >
                            <Send className="w-3 h-3" />
                            Approve & Post
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Export Action Card */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-4">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" /> Export & Deliver
            </span>

            <div className="space-y-2">
              <button
                onClick={handleExportFfmpeg}
                disabled={isExporting}
                className="w-full flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-md bg-[#2563EB] hover:bg-blue-600 active:scale-[0.99] text-white transition shadow-lg shadow-blue-500/20 disabled:opacity-50"
              >
                {isExporting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Rendering MP4 ({exportSeconds}s)...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Render 1080x1920 MP4
                  </>
                )}
              </button>

              {exportedUrl && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-md space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <Check className="w-3.5 h-3.5" /> Reel Exported Successfully
                  </div>
                  <a
                    href={exportedUrl}
                    download
                    className="block text-center text-xs font-mono bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-1.5 rounded transition"
                  >
                    Download Reel MP4
                  </a>
                </div>
              )}

              {exportProgress && !exportedUrl && (
                <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded text-[11px] font-mono text-blue-300 flex items-center justify-between">
                  <span className="truncate">{exportProgress}</span>
                  <span className="font-bold text-white shrink-0 ml-2">{exportSeconds}s</span>
                </div>
              )}
            </div>

            {/* Copy FFmpeg CLI Command */}
            <div className="pt-2 border-t border-[#232730] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-neutral-400">Terminal Command</span>
                <button
                  onClick={copyFfmpegCommand}
                  className="text-[10px] font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  {copiedCommand ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedCommand ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-[#101318] p-2 rounded border border-[#232730] text-[10px] font-mono text-neutral-300 break-all select-all">
                {getFfmpegCommand()}
              </div>
            </div>
          </div>

          {/* Social Platform Compliance Checklist */}
          <div className="bg-[#14171D] rounded-lg p-4 border border-[#232730] space-y-2">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
              Upload Verification
            </span>
            <ul className="text-xs space-y-1.5 text-neutral-300">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Instagram Reels: 9:16 (1080×1920)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Facebook Reels: H.264 & AAC standard</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Safe margins verified (text inside bounds)</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Content Approval & Social Dispatch Modal */}
      {publishModalOpen && targetClipForPublish && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#14171D] border border-[#232730] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-[#232730] flex items-center justify-between bg-[#101318]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white">
                  <Send className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Content Approval & Social Dispatch</h3>
                  <p className="text-[10px] text-neutral-400 font-mono">Review, refine caption & publish</p>
                </div>
              </div>
              <button
                onClick={() => setPublishModalOpen(false)}
                className="p-1.5 rounded-md hover:bg-[#232730] text-neutral-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4">
              {/* Selected Clip Highlight Card */}
              <div className="p-3 rounded-lg bg-[#101318] border border-[#232730] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{targetClipForPublish.title}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {targetClipForPublish.viralScore}% Viral Score
                  </span>
                </div>
                <p className="text-xs text-amber-300 font-semibold uppercase font-mono">
                  &ldquo;{targetClipForPublish.hook}&rdquo;
                </p>
                <span className="text-[10px] text-neutral-400 font-mono block">
                  Duration: {targetClipForPublish.duration.toFixed(1)}s ({targetClipForPublish.startTime.toFixed(1)}s – {targetClipForPublish.endTime.toFixed(1)}s)
                </span>
              </div>

              {/* Destination Platforms Toggle */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider block">
                  Destination Platforms
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPublishPlatforms((prev) => ({ ...prev, instagram: !prev.instagram }))
                    }
                    className={`p-2.5 rounded-lg border text-left transition flex flex-col justify-between ${
                      publishPlatforms.instagram
                        ? 'border-pink-500 bg-pink-500/10 text-white'
                        : 'border-[#232730] bg-[#101318] text-neutral-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Instagram</span>
                      <span className={`w-2 h-2 rounded-full ${publishPlatforms.instagram ? 'bg-pink-400' : 'bg-neutral-600'}`} />
                    </div>
                    <span className="text-[10px] font-mono mt-1 text-neutral-400">Reels (9:16)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPublishPlatforms((prev) => ({ ...prev, facebook: !prev.facebook }))
                    }
                    className={`p-2.5 rounded-lg border text-left transition flex flex-col justify-between ${
                      publishPlatforms.facebook
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-[#232730] bg-[#101318] text-neutral-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Facebook</span>
                      <span className={`w-2 h-2 rounded-full ${publishPlatforms.facebook ? 'bg-blue-400' : 'bg-neutral-600'}`} />
                    </div>
                    <span className="text-[10px] font-mono mt-1 text-neutral-400">Page Reels</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPublishPlatforms((prev) => ({ ...prev, youtube: !prev.youtube }))
                    }
                    className={`p-2.5 rounded-lg border text-left transition flex flex-col justify-between ${
                      publishPlatforms.youtube
                        ? 'border-red-500 bg-red-500/10 text-white'
                        : 'border-[#232730] bg-[#101318] text-neutral-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">YouTube</span>
                      <span className={`w-2 h-2 rounded-full ${publishPlatforms.youtube ? 'bg-red-400' : 'bg-neutral-600'}`} />
                    </div>
                    <span className="text-[10px] font-mono mt-1 text-neutral-400">Shorts</span>
                  </button>
                </div>
              </div>

              {/* Editable Viral Caption */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider">
                    Post Caption & Hashtags
                  </label>
                  <span className="text-[10px] font-mono text-neutral-400">
                    {publishCaption.length} characters
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={publishCaption}
                  onChange={(e) => setPublishCaption(e.target.value)}
                  placeholder="Enter caption for Instagram, Facebook, and YouTube..."
                  className="w-full bg-[#101318] border border-[#232730] rounded-lg p-3 text-xs text-white focus:outline-none focus:border-blue-500 font-sans"
                />

                {/* Quick Hashtag Chips */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {['#shorts', '#reels', '#viral', '#trending', '#fyp', '#contentcreator', '#podcast'].map(
                    (tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          if (!publishCaption.includes(tag)) {
                            setPublishCaption((prev) => `${prev} ${tag}`);
                          }
                        }}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#101318] hover:bg-[#1A1E26] border border-[#232730] text-neutral-400 hover:text-blue-300 transition"
                      >
                        +{tag}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Schedule vs Post Now */}
              <div className="space-y-2 pt-1">
                <label className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider block">
                  Delivery Timing
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setScheduleMode('now')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      scheduleMode === 'now'
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-[#232730] bg-[#101318] text-neutral-400'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Publish Immediately
                  </button>

                  <button
                    type="button"
                    onClick={() => setScheduleMode('schedule')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      scheduleMode === 'schedule'
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-[#232730] bg-[#101318] text-neutral-400'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    Schedule for Later
                  </button>
                </div>

                {scheduleMode === 'schedule' && (
                  <div className="pt-2">
                    <input
                      type="datetime-local"
                      value={scheduleDateTime}
                      onChange={(e) => setScheduleDateTime(e.target.value)}
                      className="w-full bg-[#101318] border border-[#232730] rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}
              </div>

              {/* Progress status or published links */}
              {isPublishing && (
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-300 flex items-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-blue-400/20 border-t-blue-400 rounded-full animate-spin shrink-0" />
                  <span>{publishStatusMessage}</span>
                </div>
              )}

              {publishStatusMessage && !isPublishing && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300 space-y-2">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{publishStatusMessage}</span>
                  </div>

                  {publishedResults[targetClipForPublish.id] && (
                    <div className="pt-2 border-t border-emerald-500/20 space-y-1.5">
                      <span className="text-[11px] text-neutral-300 font-bold block">
                        Live Social Links:
                      </span>
                      <div className="flex flex-col gap-1">
                        {publishedResults[targetClipForPublish.id].map((res, i) => (
                          <a
                            key={i}
                            href={res.postUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] text-blue-400 hover:text-blue-300 underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {res.platform.toUpperCase()} Post: {res.postUrl}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-[#232730] bg-[#101318] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="text-xs font-mono text-neutral-400 hover:text-white px-3 py-1.5 rounded transition"
              >
                Close
              </button>

              <button
                type="button"
                onClick={handleExecutePublish}
                disabled={isPublishing}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-500/25 transition disabled:opacity-50"
              >
                {isPublishing ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Approve & Publish Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
