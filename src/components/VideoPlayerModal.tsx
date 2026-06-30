import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Subtitles, Maximize, X, ArrowRight, Check } from 'lucide-react';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category: string;
  thumbnail: string;
}

const SAMPLE_CAPTIONS = [
  { time: 0, text: "[Gary Lineker] Good evening and welcome to our tactical breakdown of the final." },
  { time: 5, text: "Brazil has won a record-breaking sixth World Cup title at the Lusail Stadium." },
  { time: 10, text: "[Alan Shearer] And it was this tactical adjust by Dorival in the second half that did it." },
  { time: 15, text: "By widening the wings, he forced the German defenders out of their low block." },
  { time: 20, text: "And then this goal by Vinícius Jr... Absolute magic, Gary!" },
  { time: 25, text: "Just look at the body angle here as the ball drops from Neymar's chip..." },
  { time: 30, text: "Unbelievable strike! Neuer was rooted to the spot." },
  { time: 35, text: "Thanks for watching our match analysis, and stay tuned for more World Cup updates!" }
];

export default function VideoPlayerModal({ isOpen, onClose, title, category, thumbnail }: VideoPlayerModalProps) {
  if (!isOpen) return null;

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(40);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [activeSubtitle, setActiveSubtitle] = useState('');

  // Auto-playback simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  // Synchronize subtitles
  useEffect(() => {
    if (subtitlesEnabled) {
      const match = SAMPLE_CAPTIONS.slice().reverse().find((cap) => currentTime >= cap.time);
      setActiveSubtitle(match ? match.text : '');
    } else {
      setActiveSubtitle('');
    }
  }, [currentTime, subtitlesEnabled]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl">
        
        {/* Top Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-surface-container-high border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-sm bg-secondary-container text-white">
              {category}
            </span>
            <h3 className="font-headline text-base md:text-lg font-bold text-on-surface line-clamp-1">{title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title="Close video player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Stage */}
        <div className="relative aspect-video w-full bg-black group flex items-center justify-center">
          
          {/* Simulated Video Frame */}
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-full object-cover opacity-75"
            referrerPolicy="no-referrer"
          />

          {/* Subtitles Overlay */}
          {activeSubtitle && (
            <div className="absolute bottom-16 left-4 right-4 text-center z-10">
              <span className="px-4 py-2 text-sm text-white bg-black/80 rounded-md border border-white/10 font-sans tracking-wide shadow-lg">
                {activeSubtitle}
              </span>
            </div>
          )}

          {/* Tactical Overlay (Drawing circles/arrows on video) */}
          {currentTime >= 12 && currentTime <= 28 && (
            <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
              <svg className="w-full h-full absolute inset-0">
                {/* Tactical Highlight Circles */}
                <circle cx="48%" cy="45%" r="40" stroke="#ffd230" strokeWidth="3" fill="rgba(255, 210, 48, 0.15)" strokeDasharray="5" className="animate-spin" style={{ animationDuration: '20s' }} />
                <text x="48%" y="32%" fill="#ffd230" fontSize="12" fontFamily="var(--font-mono)" fontWeight="bold" textAnchor="middle">
                  VINÍCIUS JR. (FREE SPACE)
                </text>
                
                <path d="M 380 200 Q 420 220 440 240" fill="none" stroke="#6506ff" strokeWidth="4" markerEnd="url(#arrow)" />
                <text x="360" y="190" fill="#cdbdff" fontSize="11" fontFamily="var(--font-sans)" fontWeight="bold">
                  Neymar's assist path
                </text>
              </svg>
            </div>
          )}

          {/* Big Center Play/Pause Indicator (Only visible on hover or paused) */}
          {(!isPlaying || currentTime === 0) && (
            <button 
              onClick={() => setIsPlaying(true)}
              className="absolute p-5 bg-primary-container text-on-primary-fixed rounded-full shadow-2xl hover:scale-115 transition-transform duration-200 cursor-pointer z-20"
              title="Play Video"
            >
              <Play className="w-8 h-8 fill-current" />
            </button>
          )}
        </div>

        {/* Video Controls Panel */}
        <div className="p-4 bg-surface-container-high flex flex-col gap-3 font-sans">
          
          {/* Progress Timeline Slider */}
          <div className="flex items-center gap-3 w-full">
            <span className="text-xs font-mono text-on-surface-variant">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleTimelineChange}
              className="flex-grow accent-primary-container h-1.5 rounded-lg bg-surface-container-highest appearance-none cursor-pointer"
            />
            <span className="text-xs font-mono text-on-surface-variant">{formatTime(duration)}</span>
          </div>

          {/* Buttons Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Play / Pause */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface transition-colors cursor-pointer"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              </button>

              {/* Rewind */}
              <button
                onClick={() => setCurrentTime(0)}
                className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                title="Rewind"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value));
                    setIsMuted(false);
                  }}
                  className="w-16 accent-primary-container h-1 rounded-lg bg-surface-container-highest appearance-none cursor-pointer hidden sm:block"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* CC Toggle */}
              <button
                onClick={() => setSubtitlesEnabled(!subtitlesEnabled)}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  subtitlesEnabled 
                    ? 'bg-primary-container/20 text-primary-container' 
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
                title="Toggle subtitles"
              >
                <Subtitles className="w-4 h-4" />
              </button>

              {/* Fullscreen Alert (Simulation) */}
              <button
                onClick={() => alert("Simulation Mode: Fullscreen is optimized in the browser window.")}
                className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                title="Fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
