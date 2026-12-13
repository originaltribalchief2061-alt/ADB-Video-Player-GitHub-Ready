import React from 'react';
import {
  Crown,
  ListVideo,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Shuffle,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX
} from 'lucide-react';
import { MediaItem } from '../types/models';
import { formatBytes, formatDuration, formatResolutionTag } from '../utils/formatters';
import { SpectrumVisualizer } from './SpectrumVisualizer';

interface BottomPlayerBarProps {
  activeMedia: MediaItem | null;
  customAppTitle: string;
  totalVideos: number;
  totalBytes: number;
  statusSubText?: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  skipBackSec: number;
  skipForwardSec: number;
  accentColor: string;
  analyserRef: React.RefObject<AnalyserNode | null>;
  onTogglePlay: () => void;
  onStop: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSkip: (deltaSec: number) => void;
  onSeek: (sec: number) => void;
  onToggleMute: () => void;
  onChangeVolume: (vol: number) => void;
  onToggleShuffle: () => void;
  onOpenQueue: () => void;
  onEnterFullscreen: () => void;
}

export const BottomPlayerBar: React.FC<BottomPlayerBarProps> = ({
  activeMedia,
  customAppTitle,
  totalVideos,
  totalBytes,
  statusSubText,
  isPlaying,
  currentTime,
  duration,
  volume,
  muted,
  shuffle,
  skipBackSec,
  skipForwardSec,
  accentColor,
  analyserRef,
  onTogglePlay,
  onStop,
  onPrev,
  onNext,
  onSkip,
  onSeek,
  onToggleMute,
  onChangeVolume,
  onToggleShuffle,
  onOpenQueue,
  onEnterFullscreen
}) => {
  const resTag = activeMedia ? formatResolutionTag(activeMedia.width, activeMedia.height) : '';

  return (
    <footer className="bottom-player-bar">
      <div className="bottom-brand">
        <div className="crown-badge" aria-hidden="true">
          <Crown size={18} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {activeMedia ? activeMedia.fileName : customAppTitle || 'ADB Video Player'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {statusSubText || `Total Videos: ${totalVideos} | Total Size: ${formatBytes(totalBytes)}`}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button type="button" className={`icon-btn ${shuffle ? 'active' : ''}`} onClick={onToggleShuffle} title="Shuffle">
          <Shuffle size={14} />
        </button>
        <button type="button" className="icon-btn" onClick={onPrev} title="Previous">
          <SkipBack size={15} />
        </button>
        <button type="button" className="skip-btn" onClick={() => onSkip(-skipBackSec)} disabled={!activeMedia} title={`Skip Back ${skipBackSec}s`}>
          <RotateCcw size={12} /> -{skipBackSec}s
        </button>
        <button type="button" className="bottom-play-btn" onClick={onTogglePlay} title="Play / Pause (Space)">
          {isPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" style={{ marginLeft: 2 }} />}
        </button>
        <button type="button" className="skip-btn" onClick={() => onSkip(skipForwardSec)} disabled={!activeMedia} title={`Skip Forward ${skipForwardSec}s`}>
          +{skipForwardSec}s <RotateCw size={12} />
        </button>
        <button type="button" className="icon-btn" onClick={onNext} title="Next">
          <SkipForward size={15} />
        </button>
        <button type="button" className="icon-btn" onClick={onStop} title="Stop">
          <Square size={13} />
        </button>

        <button type="button" className="icon-btn" onClick={onToggleMute} title="Mute / Unmute" style={{ marginLeft: 6 }}>
          {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        <input
          type="range"
          className="volume-slider"
          min={0}
          max={1}
          step={0.02}
          value={muted ? 0 : volume}
          onChange={(e) => onChangeVolume(Number(e.target.value))}
          aria-label="Master volume"
        />

        <input
          type="range"
          className="seek-range"
          style={{ width: 125, marginLeft: 6 }}
          min={0}
          max={Math.max(1, Math.round(duration))}
          value={Math.min(Math.round(duration), Math.round(currentTime))}
          disabled={!activeMedia || duration <= 0}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Seek position"
        />
        <span className="time-code" style={{ minWidth: 84, textAlign: 'center' }}>
          {formatDuration(currentTime)} / {formatDuration(duration)}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {resTag && <span className="tech-badge tech-badge-red">{resTag}</span>}
        <button type="button" className="icon-btn" onClick={onOpenQueue} title="Queue & Import Manager">
          <ListVideo size={16} />
        </button>
        <button type="button" className="icon-btn" onClick={onEnterFullscreen} title="Open Player in Fullscreen">
          <Maximize2 size={15} />
        </button>
        <SpectrumVisualizer analyserRef={analyserRef} isPlaying={isPlaying} accentColor={accentColor} />
      </div>
    </footer>
  );
};
