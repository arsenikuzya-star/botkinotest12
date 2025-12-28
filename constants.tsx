
import { Movie, Quality } from './types';

export const INITIAL_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Интерстеллар',
    isSeries: false,
    description: 'Когда Земля становится непригодной для жизни, группа исследователей отправляется в путешествие через черную дыру.',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000',
    genres: ['Фантастика', 'Драма'],
    year: 2014,
    baseRating: 8.7,
    reviews: [],
    sources: [
      { quality: '1080p', voiceover: 'Дубляж', fileUrl: 'https://t.me/c/1/101' },
      { quality: '4K', voiceover: 'Оригинал', fileUrl: 'https://t.me/c/1/102' }
    ]
  },
  {
    id: 'ser-1',
    title: 'Пацаны',
    isSeries: true,
    description: 'Отряд добровольцев бросает вызов зарвавшимся супергероям.',
    posterUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000',
    genres: ['Боевик', 'Комедия'],
    year: 2019,
    baseRating: 8.7,
    reviews: [],
    seasons: [
      {
        number: 1,
        episodes: [
          { 
            number: 1, 
            title: 'Название игры', 
            sources: [{ quality: '1080p', voiceover: 'RHS', fileUrl: 'https://t.me/c/1/201' }]
          },
          { 
            number: 2, 
            title: 'Вишенка', 
            sources: [{ quality: '1080p', voiceover: 'RHS', fileUrl: 'https://t.me/c/1/202' }]
          }
        ]
      }
    ]
  }
];

export const AVAILABLE_QUALITIES: Quality[] = ['480p', '720p', '1080p', '4K'];
export const AVAILABLE_VOICEOVERS = ['Оригинал', 'Дубляж', 'RHS', 'LostFilm', 'AlexFilm', 'HDRezka'];
export const AVAILABLE_GENRES = ['Боевик', 'Комедия', 'Драма', 'Ужасы', 'Фантастика', 'Триллер', 'Криминал'];
