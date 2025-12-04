import React from 'react';
import { VideoContent } from '../types';
import Button from './Button';

interface VideoCardProps {
  video: VideoContent;
  isUnlocked: boolean;
  onUnlock: (video: VideoContent) => void;
  onPlay: (video: VideoContent) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, isUnlocked, onUnlock, onPlay }) => {
  const isLocked = video.isPremium && !isUnlocked;

  return (
    <div className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-brand-gold/30 transition-all duration-300 shadow-xl">
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isLocked ? 'blur-sm brightness-50' : ''}`}
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          {video.isPremium && (
            <span className="bg-brand-gold text-black text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
              VIP
            </span>
          )}
          {!video.isPremium && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
              Grátis
            </span>
          )}
        </div>

        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-mono px-2 py-1 rounded">
          {video.duration}
        </div>

        {/* Lock Overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4">
            <div className="bg-black/40 p-3 rounded-full backdrop-blur-md mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-brand-gold">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <p className="text-white font-bold text-center mb-4 drop-shadow-lg">Conteúdo Exclusivo</p>
          </div>
        )}

        {/* Play Overlay (Unlocked) */}
        {!isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => onPlay(video)}>
            <div className="bg-brand-500/80 p-4 rounded-full backdrop-blur-sm transform group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white border-none">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="p-4">
        <h3 className="text-lg font-serif font-bold text-white mb-1 truncate">{video.title}</h3>
        <p className="text-zinc-400 text-sm line-clamp-2 mb-3 h-10">{video.description}</p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center text-zinc-500 text-xs gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
              <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
              <path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" />
            </svg>
            {video.views.toLocaleString()}
          </div>
          
          {isLocked ? (
            <Button variant="gold" className="px-4 py-1.5 text-sm" onClick={() => onUnlock(video)}>
              Liberar R$ {video.price?.toFixed(2)}
            </Button>
          ) : (
             <span className="text-green-400 text-sm font-bold flex items-center gap-1">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                </svg>
               Liberado
             </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;