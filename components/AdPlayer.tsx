
import React, { useState, useEffect } from 'react';
import { CustomAd } from '../types';

interface AdPlayerProps {
  onComplete: () => void;
  onCancel: () => void;
  adConfig: CustomAd;
}

const AdPlayer: React.FC<AdPlayerProps> = ({ onComplete, onCancel, adConfig }) => {
  const [timeLeft, setTimeLeft] = useState(8);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAdClick = () => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.openLink(adConfig.redirectUrl);
    } else {
      window.open(adConfig.redirectUrl, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="max-w-xl w-full px-6 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-xs font-black uppercase tracking-[0.5em] text-neutral-500">Рекламная интеграция</h2>
          <p className="text-[10px] text-neutral-700 uppercase font-bold">Файл будет доступен через: {timeLeft}с</p>
        </div>

        <div 
          onClick={handleAdClick}
          className="group relative aspect-video bg-neutral-900 border border-neutral-800 overflow-hidden cursor-pointer shadow-[0_0_50px_rgba(255,255,255,0.05)] hover:border-white transition-all duration-500"
        >
          <img src={adConfig.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-8">
            <div className="space-y-2">
              <p className="text-xl font-black uppercase leading-tight group-hover:tracking-wider transition-all">{adConfig.title}</p>
              <span className="inline-block bg-white text-black text-[9px] px-2 py-1 font-black uppercase">Узнать больше ↗</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-6">
          {timeLeft > 0 ? (
            <div className="w-full h-1 bg-neutral-900 overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-1000 ease-linear" 
                style={{ width: `${((8 - timeLeft) / 8) * 100}%` }} 
              />
            </div>
          ) : (
            <button
              onClick={onComplete}
              className="w-full bg-white text-black py-5 font-black uppercase text-sm hover:invert transition-all shadow-[0_10px_40px_rgba(255,255,255,0.2)] animate-in zoom-in"
            >
              ПОЛУЧИТЬ ФИЛЬМ
            </button>
          )}
          <button onClick={onCancel} className="text-neutral-600 text-[9px] uppercase font-black hover:text-white transition-colors">Отмена и выход</button>
        </div>
      </div>
    </div>
  );
};

export default AdPlayer;
