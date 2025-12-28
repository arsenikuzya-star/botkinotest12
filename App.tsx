
import React, { useState, useEffect } from 'react';
import { UserRole, Movie, Review, CustomAd, VideoSource } from './types';
import { INITIAL_MOVIES } from './constants';
import Layout from './components/Layout';
import AdminPanel from './components/AdminPanel';
import ClientView from './components/ClientView';

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        expand: () => void;
        sendData: (data: string) => void;
        close: () => void;
        openLink: (url: string) => void;
      };
    };
  }
}

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.CLIENT);
  const [movies, setMovies] = useState<Movie[]>(INITIAL_MOVIES);
  const [watchedMovies, setWatchedMovies] = useState<Movie[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState('');
  
  const [adConfig, setAdConfig] = useState<CustomAd>({
    title: 'РЕКЛАМА: ЛУЧШИЕ КАНАЛЫ ТУТ!',
    imageUrl: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1000',
    redirectUrl: 'https://t.me/your_link',
    isActive: true
  });

  const markAsWatched = (movie: Movie, source: VideoSource) => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.sendData(JSON.stringify({
        action: 'SEND_MOVIE',
        fileUrl: source.fileUrl,
        title: movie.title,
        quality: source.quality,
        voiceover: source.voiceover
      }));
      setTimeout(() => window.Telegram.WebApp.close(), 1000);
    }
  };

  return (
    <Layout role={role} onRoleSwitch={setRole}>
      {role === UserRole.ADMIN ? (
        !isAdminAuthenticated ? (
          <div className="min-h-[60vh] flex items-center justify-center animate-in zoom-in duration-500">
            <form onSubmit={(e) => { e.preventDefault(); if(passInput === 'admin123') setIsAdminAuthenticated(true); }} className="bg-neutral-950 p-10 border border-neutral-900 space-y-6 w-full max-w-sm">
              <h2 className="text-xl font-black text-center uppercase">Admin Gate</h2>
              <input type="password" value={passInput} onChange={e => setPassInput(e.target.value)} className="w-full bg-black border border-neutral-800 p-4 text-center outline-none focus:border-white transition-all" placeholder="PASSWORD" />
              <button className="w-full bg-white text-black py-4 font-black uppercase text-xs">Войти</button>
            </form>
          </div>
        ) : (
          <AdminPanel movies={movies} onAddMovie={m => setMovies([m, ...movies])} onDeleteMovie={id => setMovies(movies.filter(m => m.id !== id))} adConfig={adConfig} setAdConfig={setAdConfig} />
        )
      ) : (
        <ClientView movies={movies} onAddReview={() => {}} onMovieWatched={markAsWatched} watchedMovies={watchedMovies} adConfig={adConfig} />
      )}
    </Layout>
  );
};

export default App;
