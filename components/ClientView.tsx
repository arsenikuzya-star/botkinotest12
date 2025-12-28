
import React, { useState, useEffect } from 'react';
import { Movie, Quality, Review, CustomAd, VideoSource, Season, Episode } from '../types';
import MovieCard from './MovieCard';
import AdPlayer from './AdPlayer';
import { getPersonalRecommendations } from '../services/geminiService';

interface ClientViewProps {
  movies: Movie[];
  onAddReview: (movieId: string, review: Review) => void;
  onMovieWatched: (movie: Movie, source: VideoSource) => void;
  watchedMovies: Movie[];
  adConfig: CustomAd;
}

const ClientView: React.FC<ClientViewProps> = ({ movies, onAddReview, onMovieWatched, watchedMovies, adConfig }) => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [activeSeason, setActiveSeason] = useState<number>(1);
  const [activeEpisode, setActiveEpisode] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAd, setShowAd] = useState(false);
  const [selectedSource, setSelectedSource] = useState<VideoSource | null>(null);
  
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [isRecommending, setIsRecommending] = useState(false);

  // Фильтрация с оптимизацией
  const filteredMovies = movies.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartWatching = (source: VideoSource) => {
    setSelectedSource(source);
    setShowAd(true);
  };

  const currentSeasonData = selectedMovie?.seasons?.find(s => s.number === activeSeason);
  const currentEpisodeData = currentSeasonData?.episodes.find(e => e.number === activeEpisode);

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Search bar with neon glow */}
      <div className="relative group max-w-4xl">
        <input 
          type="text"
          placeholder="ПОИСК КИНО И СЕРИАЛОВ..."
          className="w-full bg-transparent text-4xl sm:text-6xl font-black uppercase outline-none placeholder:text-neutral-900 focus:placeholder:text-neutral-800 transition-all tracking-tighter"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="h-[2px] w-full bg-neutral-900 group-focus-within:bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-500" />
      </div>

      {/* Grid of movies */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
        {filteredMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} onClick={(m) => {
            setSelectedMovie(m);
            setActiveSeason(1);
            setActiveEpisode(1);
          }} />
        ))}
      </section>

      {/* Modern Modal for Details */}
      {selectedMovie && (
        <div className="fixed inset-0 z-[60] bg-black overflow-y-auto animate-in slide-in-from-bottom-8 duration-500">
          <div className="max-w-6xl mx-auto w-full p-6 sm:p-20">
            <button onClick={() => setSelectedMovie(null)} className="fixed top-10 right-10 bg-white text-black w-12 h-12 rounded-full font-black z-[70] hover:scale-110 transition-transform">✕</button>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Poster & Basic Info */}
              <div className="lg:col-span-4 space-y-8">
                <img src={selectedMovie.posterUrl} className="w-full aspect-[2/3] object-cover border border-neutral-800 shadow-2xl" />
                <div className="flex items-center justify-between bg-neutral-950 p-6 border border-neutral-900">
                  <div className="text-center">
                    <p className="text-[10px] text-neutral-500 font-black uppercase">Рейтинг</p>
                    <p className="text-2xl font-black">★ {selectedMovie.baseRating}</p>
                  </div>
                  <div className="text-center border-l border-neutral-800 pl-6">
                    <p className="text-[10px] text-neutral-500 font-black uppercase">Год</p>
                    <p className="text-2xl font-black">{selectedMovie.year}</p>
                  </div>
                </div>
              </div>

              {/* Selection Interface */}
              <div className="lg:col-span-8 space-y-12">
                <div className="space-y-4">
                  <h2 className="text-6xl font-black uppercase leading-[0.9] tracking-tighter">{selectedMovie.title}</h2>
                  <p className="text-neutral-500 text-sm leading-relaxed max-w-xl">{selectedMovie.description}</p>
                </div>

                {selectedMovie.isSeries ? (
                  <div className="space-y-10 bg-neutral-950 p-8 border border-neutral-900">
                    {/* Season Selector */}
                    <div className="space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Сезоны</p>
                      <div className="flex gap-2">
                        {selectedMovie.seasons?.map(s => (
                          <button key={s.number} onClick={() => setActiveSeason(s.number)} className={`px-4 py-2 text-xs font-black border transition-all ${activeSeason === s.number ? 'bg-white text-black' : 'border-neutral-800 text-neutral-500 hover:border-white'}`}>СЕЗОН {s.number}</button>
                        ))}
                      </div>
                    </div>

                    {/* Episode Selector */}
                    <div className="space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Серии ({currentSeasonData?.episodes.length})</p>
                      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                        {currentSeasonData?.episodes.map(e => (
                          <button key={e.number} onClick={() => setActiveEpisode(e.number)} className={`aspect-square text-[10px] font-black border transition-all ${activeEpisode === e.number ? 'bg-white text-black' : 'border-neutral-800 text-neutral-500 hover:border-white'}`}>{e.number}</button>
                        ))}
                      </div>
                    </div>

                    {/* Episode Sources */}
                    <div className="space-y-4 pt-6 border-t border-neutral-900">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">Доступные варианты просмотра:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {currentEpisodeData?.sources.map((src, i) => (
                          <button 
                            key={i} 
                            onClick={() => handleStartWatching(src)}
                            className="flex items-center justify-between p-4 border border-neutral-800 hover:bg-white hover:text-black transition-all group"
                          >
                            <span className="text-[10px] font-black uppercase">{src.voiceover}</span>
                            <span className="text-[10px] font-black opacity-50 group-hover:opacity-100">{src.quality}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 bg-neutral-950 p-8 border border-neutral-900">
                     <p className="text-[10px] font-black uppercase tracking-widest text-white">Выбор качества и озвучки:</p>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedMovie.sources?.map((src, i) => (
                          <button 
                            key={i} 
                            onClick={() => handleStartWatching(src)}
                            className="flex items-center justify-between p-5 border border-neutral-800 hover:bg-white hover:text-black transition-all group"
                          >
                            <span className="text-[11px] font-black uppercase">{src.voiceover}</span>
                            <span className="text-[11px] font-black border px-2 py-0.5 border-current">{src.quality}</span>
                          </button>
                        ))}
                     </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showAd && selectedSource && (
        <AdPlayer 
          adConfig={adConfig}
          onComplete={() => {
            setShowAd(false);
            if (selectedMovie) onMovieWatched(selectedMovie, selectedSource);
          }} 
          onCancel={() => setShowAd(false)} 
        />
      )}
    </div>
  );
};

export default ClientView;
