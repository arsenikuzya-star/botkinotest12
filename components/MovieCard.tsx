
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const avgRating = movie.reviews.length > 0 
    ? (movie.reviews.reduce((acc, r) => acc + r.rating, 0) / movie.reviews.length).toFixed(1)
    : movie.baseRating;

  return (
    <div 
      onClick={() => onClick(movie)}
      className="group cursor-pointer space-y-4 perspective-1000"
    >
      <div className="relative aspect-[2/3] bg-neutral-900 overflow-hidden border border-neutral-800 transition-all duration-500 group-hover:border-white group-hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] group-hover:-translate-y-2 transform-gpu">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
          <button className="w-full bg-white text-black py-2 text-[10px] font-black uppercase tracking-widest">Смотреть</button>
        </div>
      </div>
      
      <div className="transition-transform duration-500 group-hover:translate-x-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-black uppercase truncate pr-2 tracking-tight group-hover:text-white transition-colors">{movie.title}</h3>
          <span className="text-[10px] font-mono text-neutral-600">{movie.year}</span>
        </div>
        <div className="flex items-center space-x-2 mt-1">
          <span className="text-[10px] bg-white text-black px-1.5 py-0.5 font-black flex items-center">
            <svg className="w-2 h-2 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            {avgRating}
          </span>
          <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">{movie.genres[0]}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
