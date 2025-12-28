
import { GoogleGenAI, Type } from "@google/genai";
import { Movie } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface MovieMetadata {
  description: string;
  year: number;
  genres: string[];
  rating: number;
}

export const fetchMovieMetadata = async (title: string): Promise<MovieMetadata | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Предоставь метаданные для фильма "${title}". Верни только JSON на русском языке.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING, description: 'Краткое описание фильма' },
            year: { type: Type.INTEGER, description: 'Год выпуска' },
            genres: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Основные жанры' },
            rating: { type: Type.NUMBER, description: 'Рейтинг от 1 до 10' }
          },
          required: ['description', 'year', 'genres', 'rating']
        }
      }
    });

    return JSON.parse(response.text) as MovieMetadata;
  } catch (error) {
    console.error("Failed to fetch movie metadata:", error);
    return null;
  }
};

export const getPersonalRecommendations = async (watchedMovies: Movie[], allMovies: Movie[]): Promise<string[]> => {
  if (watchedMovies.length === 0) return [];
  
  const watchedTitles = watchedMovies.map(m => m.title).join(', ');
  const availableOptions = allMovies.map(m => `ID: ${m.id}, Title: ${m.title}, Genres: ${m.genres.join('/')}`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Пользователь посмотрел следующие фильмы: ${watchedTitles}. 
      Из списка доступных фильмов ниже, выбери 3 наиболее подходящих ID. 
      Верни только массив ID в формате JSON.
      Доступные фильмы:
      ${availableOptions}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text) as string[];
  } catch (error) {
    console.error("Failed to get recommendations:", error);
    return [];
  }
};
