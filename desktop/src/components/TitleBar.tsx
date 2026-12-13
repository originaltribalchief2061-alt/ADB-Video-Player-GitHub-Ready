import React from 'react';
import {
  BrainCircuit,
  FolderKanban,
  Library,
  ListMusic,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  PictureInPicture2,
  PlayCircle,
  Search,
  Settings,
  Sliders,
  Square,
  X
} from 'lucide-react';
import { ScreenId } from '../types/models';

interface TitleBarProps {
  activeScreen: ScreenId;
  customAppTitle: string;
  customEditionTag: string;
  onSelectScreen: (screen: ScreenId) => void;
  isMaximized: boolean;
  isMiniPlayer: boolean;
  sleepRemainingSec: number | null;
  onOpenSearch: () => void;
  onOpenSleepTimer: () => void;
  onToggleMiniPlayer: () => void;
  onToggleFullscreen: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
}

const NAV_TABS: Array<{ id: ScreenId; label: string; icon: React.ReactNode }> = [
  { id: 'library', label: 'Media Library', icon: <Library size={14} /> },
  { id: 'playlist', label: 'Playlist', icon: <ListMusic size={14} /> },
  { id: 'player', label: 'Player', icon: <PlayCircle size={14} /> },
  { id: 'queue', label: 'Queue', icon: <FolderKanban size={14} /> },
  { id: 'vision', label: 'Smart Vision', icon: <BrainCircuit size={14} /> },
  { id: 'equalizer', label: 'Equalizer', icon: <Sliders size={14} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={14} /> }
];

export const TitleBar: React.FC<TitleBarProps> = ({
  activeScreen,
  customAppTitle,
  customEditionTag,
  onSelectScreen,
  isMaximized,
  isMiniPlayer,
  sleepRemainingSec,
  onOpenSearch,
  onOpenSleepTimer,
  onToggleMiniPlayer,
  onToggleFullscreen,
  onMinimize,
  onToggleMaximize,
  onClose
}) => {
  const sleepLabel =
    sleepRemainingSec !== null && sleepRemainingSec > 0
      ? `${Math.ceil(sleepRemainingSec / 60)}m`
      : null;

  return (
    <header className="titlebar">
      <div className="brand-group">
        <div className="brand-badge" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 21 12 5 21 5 3" />
          </svg>
        </div>
        <span className="brand-title">{customAppTitle || 'ADB Video Player'}</span>
        {customEditionTag && <span className="brand-edition">{customEditionTag}</span>}
      </div>

      {!isMiniPlayer && (
        <nav className="top-nav-tabs titlebar-no-drag" aria-label="Primary modules">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`top-nav-tab ${activeScreen === tab.id ? 'active' : ''}`}
              onClick={() => onSelectScreen(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      )}

      <div className="titlebar-actions titlebar-no-drag">
        {!isMiniPlayer && (
          <>
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              title="Global Search (Ctrl+K)"
              aria-label="Global Search"
            >
              <Search size={15} />
            </button>
            <button
              type="button"
              className={`btn btn-ghost btn-xs ${sleepLabel ? 'active' : ''}`}
              onClick={onOpenSleepTimer}
              title="Sleep Timer"
            >
              <Moon size={14} />
              {sleepLabel && <span>{sleepLabel}</span>}
            </button>
          </>
        )}

        <button
          type="button"
          className={`icon-btn ${isMiniPlayer ? 'active' : ''}`}
          onClick={onToggleMiniPlayer}
          title="Toggle Mini Player (P)"
          aria-label="Toggle Mini Player"
        >
          <PictureInPicture2 size={15} />
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleFullscreen}
          title="True Fullscreen (F / F11)"
          aria-label="Enter Fullscreen"
        >
          <Maximize2 size={15} />
        </button>

        <div className="window-controls">
          <button type="button" className="win-btn" onClick={onMinimize} aria-label="Minimize window">
            <Minus size={14} />
          </button>
          <button
            type="button"
            className="win-btn"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
          >
            {isMaximized ? <Minimize2 size={13} /> : <Square size={12} />}
          </button>
          <button type="button" className="win-btn win-btn-close" onClick={onClose} aria-label="Close application">
            <X size={15} />
          </button>
        </div>
      </div>
    </header>
  );
};
