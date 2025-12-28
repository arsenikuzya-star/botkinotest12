
import React, { useState } from 'react';
import { Movie, Quality, CustomAd, VideoSource, Season, Episode } from '../types';
import { AVAILABLE_QUALITIES, AVAILABLE_VOICEOVERS, AVAILABLE_GENRES } from '../constants';
import { fetchMovieMetadata } from '../services/geminiService';

interface AdminPanelProps {
  movies: Movie[];
  onAddMovie: (movie: Movie) => void;
  onDeleteMovie: (id: string) => void;
  adConfig: CustomAd;
  setAdConfig: (ad: CustomAd) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ movies, onAddMovie, onDeleteMovie, adConfig, setAdConfig }) => {
  const [activeTab, setActiveTab] = useState<'MOVIES' | 'AD' | 'GUIDE'>('MOVIES');
  const [isAdding, setIsAdding] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const [isSeries, setIsSeries] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [year, setYear] = useState(2024);
  const [rating, setRating] = useState(7.0);
  const [genres, setGenres] = useState<string[]>([]);
  
  const [movieSources, setMovieSources] = useState<VideoSource[]>([{ quality: '1080p', voiceover: 'Дубляж', fileUrl: '' }]);
  const [seasons, setSeasons] = useState<Season[]>([
    { number: 1, episodes: [{ number: 1, title: 'Серия 1', sources: [{ quality: '1080p', voiceover: 'Дубляж', fileUrl: '' }] }] }
  ]);

  const handleAiFill = async () => {
    if (!title) return;
    setIsAiLoading(true);
    const meta = await fetchMovieMetadata(title);
    if (meta) {
      setDescription(meta.description);
      setYear(meta.year);
      setGenres(meta.genres);
      setRating(meta.rating);
      setPosterUrl(`https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000`);
    }
    setIsAiLoading(false);
  };

  const addMovieSource = () => setMovieSources([...movieSources, { quality: '1080p', voiceover: 'Дубляж', fileUrl: '' }]);
  const addSeason = () => setSeasons([...seasons, { number: seasons.length + 1, episodes: [] }]);
  const addEpisode = (seasonIdx: number) => {
    const newSeasons = [...seasons];
    newSeasons[seasonIdx].episodes.push({
      number: newSeasons[seasonIdx].episodes.length + 1,
      title: `Серия ${newSeasons[seasonIdx].episodes.length + 1}`,
      sources: [{ quality: '1080p', voiceover: 'Дубляж', fileUrl: '' }]
    });
    setSeasons(newSeasons);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMovie: Movie = {
      id: Date.now().toString(),
      title, description, posterUrl, year, baseRating: rating, genres, reviews: [],
      isSeries, sources: isSeries ? undefined : movieSources, seasons: isSeries ? seasons : undefined
    };
    onAddMovie(newMovie);
    setIsAdding(false);
  };

  return (
    <div className="space-y-12 pb-32">
      {/* Главная навигация */}
      <div className="flex bg-neutral-900/30 p-1.5 rounded-3xl border border-neutral-800 w-full max-w-3xl mx-auto backdrop-blur-md">
        <button onClick={() => setActiveTab('MOVIES')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all ${activeTab === 'MOVIES' ? 'bg-white text-black shadow-xl' : 'text-neutral-500 hover:text-white'}`}>🎬 Контент</button>
        <button onClick={() => setActiveTab('AD')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all ${activeTab === 'AD' ? 'bg-white text-black shadow-xl' : 'text-neutral-500 hover:text-white'}`}>💰 Реклама</button>
        <button onClick={() => setActiveTab('GUIDE')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all ${activeTab === 'GUIDE' ? 'bg-yellow-400 text-black shadow-xl' : 'text-neutral-500 hover:text-white'}`}>🎓 Школа Чайника</button>
      </div>

      {activeTab === 'MOVIES' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-neutral-900 pb-10">
            <div>
              <h2 className="text-6xl font-black uppercase tracking-tighter italic">Склад Кино</h2>
              <p className="text-neutral-600 text-[10px] font-bold uppercase mt-2 tracking-widest">Тут ты наполняешь свою империю контентом</p>
            </div>
            <button onClick={() => setIsAdding(!isAdding)} className="bg-white text-black px-12 py-5 font-black uppercase text-xs hover:scale-105 active:scale-95 transition-all rounded-full shadow-2xl shadow-white/10">
              {isAdding ? 'Закрыть редактор' : '+ Добавить Фильм / Сериал'}
            </button>
          </div>

          {isAdding && (
            <form onSubmit={handleSubmit} className="bg-neutral-950 p-8 md:p-16 rounded-[40px] border border-neutral-900 space-y-16 shadow-3xl animate-in zoom-in-95 duration-500 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">1. Кто это?</label>
                      <div className="flex bg-neutral-900/50 p-1.5 rounded-2xl border border-neutral-800">
                        <button type="button" onClick={() => setIsSeries(false)} className={`flex-1 py-4 text-[10px] font-black uppercase rounded-xl transition-all ${!isSeries ? 'bg-neutral-700 text-white' : 'text-neutral-600'}`}>Фильм</button>
                        <button type="button" onClick={() => setIsSeries(true)} className={`flex-1 py-4 text-[10px] font-black uppercase rounded-xl transition-all ${isSeries ? 'bg-neutral-700 text-white' : 'text-neutral-600'}`}>Сериал</button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">2. Название и Магия AI</label>
                      <div className="flex gap-3">
                        <input required value={title} onChange={e => setTitle(e.target.value)} className="flex-1 bg-black border border-neutral-800 p-6 text-lg font-bold rounded-2xl outline-none focus:border-white transition-all shadow-inner" placeholder="Напр: Человек-паук" />
                        <button type="button" onClick={handleAiFill} className="px-8 bg-white text-black font-black rounded-2xl hover:bg-yellow-400 transition-all shadow-xl disabled:opacity-50" disabled={isAiLoading}>
                          {isAiLoading ? '⌛' : 'AI'}
                        </button>
                      </div>
                      <p className="text-[9px] text-neutral-600 font-bold uppercase">Нажми AI, чтобы Гемини сам заполнил описание и год!</p>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">3. Картинка (Постер)</label>
                      <input value={posterUrl} onChange={e => setPosterUrl(e.target.value)} className="w-full bg-black border border-neutral-800 p-5 rounded-2xl outline-none focus:border-white transition-all text-xs" placeholder="Ссылка на фото (заканчивается на .jpg или .png)" />
                    </div>
                  </div>

                  <div className="space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">4. Где лежит файл? (Самое важное)</label>
                      {!isSeries ? (
                        <div className="space-y-6">
                          {movieSources.map((src, idx) => (
                            <div key={idx} className="bg-neutral-900/50 p-6 rounded-3xl border border-neutral-800 space-y-4 relative">
                              <div className="grid grid-cols-2 gap-4">
                                <select value={src.quality} onChange={e => {const n = [...movieSources]; n[idx].quality = e.target.value as Quality; setMovieSources(n)}} className="bg-black border border-neutral-800 p-4 rounded-xl text-[10px] font-black uppercase">
                                  {AVAILABLE_QUALITIES.map(q => <option key={q} value={q}>{q}</option>)}
                                </select>
                                <select value={src.voiceover} onChange={e => {const n = [...movieSources]; n[idx].voiceover = e.target.value; setMovieSources(n)}} className="bg-black border border-neutral-800 p-4 rounded-xl text-[10px] font-black uppercase">
                                  {AVAILABLE_VOICEOVERS.map(v => <option key={v} value={v}>{v}</option>)}
                                </select>
                              </div>
                              <input required placeholder="Вставь сюда ссылку на сообщение из твоего ТГ канала" value={src.fileUrl} onChange={e => {const n = [...movieSources]; n[idx].fileUrl = e.target.value; setMovieSources(n)}} className="w-full bg-black border border-neutral-800 p-4 rounded-xl text-[10px] outline-none focus:border-white" />
                              {idx > 0 && <button type="button" onClick={() => setMovieSources(movieSources.filter((_, i) => i !== idx))} className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 rounded-full text-[10px] font-black">×</button>}
                            </div>
                          ))}
                          <button type="button" onClick={addMovieSource} className="w-full border-2 border-dashed border-neutral-800 py-4 rounded-2xl text-[9px] font-black uppercase text-neutral-500 hover:text-white transition-all">+ Добавить другую озвучку/качество</button>
                        </div>
                      ) : (
                        <div className="space-y-6">
                           <p className="text-[10px] text-neutral-600 italic">Нажми "Добавить серию" и вставь ссылку для каждой серии отдельно</p>
                           {seasons.map((s, sIdx) => (
                             <div key={sIdx} className="bg-neutral-900/50 rounded-3xl p-6 border border-neutral-800">
                                <h4 className="text-xs font-black uppercase mb-4">Сезон {s.number}</h4>
                                <div className="space-y-4">
                                  {s.episodes.map((ep, eIdx) => (
                                    <input key={eIdx} placeholder={`Ссылка на ${ep.number} серию`} value={ep.sources[0].fileUrl} onChange={e => {
                                      const n = [...seasons]; n[sIdx].episodes[eIdx].sources[0].fileUrl = e.target.value; setSeasons(n);
                                    }} className="w-full bg-black border border-neutral-800 p-3 rounded-xl text-[10px] outline-none" />
                                  ))}
                                  <button type="button" onClick={() => addEpisode(sIdx)} className="text-[9px] font-black text-neutral-400 hover:text-white transition-all uppercase">+ Добавить серию</button>
                                </div>
                             </div>
                           ))}
                        </div>
                      )}
                    </div>
                  </div>
               </div>

               <button type="submit" className="w-full bg-white text-black py-8 rounded-3xl font-black uppercase text-sm hover:bg-yellow-400 transition-all shadow-3xl shadow-white/5 active:scale-[0.98]">Сохранить на сервере</button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {movies.map(movie => (
              <div key={movie.id} className="bg-neutral-950 border border-neutral-900 p-6 rounded-[32px] flex items-center space-x-6 group hover:border-neutral-700 transition-all shadow-xl">
                <img src={movie.posterUrl} className="w-20 h-28 object-cover rounded-2xl shadow-2xl transition-transform group-hover:scale-105" />
                <div className="flex-1 overflow-hidden">
                  <h5 className="font-black uppercase text-sm truncate">{movie.title}</h5>
                  <p className="text-[9px] text-neutral-600 font-bold mt-1 uppercase tracking-widest">{movie.isSeries ? 'Сериал' : 'Фильм'} • {movie.year}</p>
                  <button onClick={() => onDeleteMovie(movie.id)} className="mt-4 text-[9px] font-black text-red-900 hover:text-red-500 uppercase transition-all tracking-widest">Удалить из базы</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'AD' && (
        <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in duration-500">
           <div className="text-center space-y-4">
              <h2 className="text-6xl font-black uppercase tracking-tighter italic">Касса 💰</h2>
              <p className="text-neutral-500 text-[10px] font-bold uppercase tracking-[0.3em]">Тут ты управляешь рекламой</p>
           </div>
           
           <div className="bg-neutral-950 p-12 rounded-[48px] border border-neutral-900 space-y-10 shadow-3xl">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest ml-4">Текст на баннере (Призыв)</label>
                <input value={adConfig.title} onChange={e => setAdConfig({...adConfig, title: e.target.value})} className="w-full bg-black border border-neutral-800 p-6 text-base font-black rounded-3xl outline-none focus:border-white transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest ml-4">Картинка баннера (URL)</label>
                <input value={adConfig.imageUrl} onChange={e => setAdConfig({...adConfig, imageUrl: e.target.value})} className="w-full bg-black border border-neutral-800 p-6 text-sm rounded-3xl outline-none" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest ml-4">Твоя реферальная ссылка (Куда ведет)</label>
                <input value={adConfig.redirectUrl} onChange={e => setAdConfig({...adConfig, redirectUrl: e.target.value})} className="w-full bg-black border border-neutral-800 p-6 text-sm rounded-3xl outline-none font-mono" />
              </div>
              
              <div className="pt-10 border-t border-neutral-900">
                <p className="text-[10px] font-black uppercase text-neutral-800 mb-6 text-center tracking-widest">Так это видит твой клиент:</p>
                <div className="relative aspect-[21/9] bg-neutral-900 border border-neutral-800 overflow-hidden rounded-[32px] group">
                  <img src={adConfig.imageUrl} className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                    <p className="text-3xl font-black uppercase leading-tight italic drop-shadow-[0_10px_10px_rgba(0,0,0,1)]">{adConfig.title}</p>
                  </div>
                </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'GUIDE' && (
        <div className="max-w-5xl mx-auto space-y-24 animate-in slide-in-from-bottom-12 duration-1000">
          <div className="text-center space-y-6">
            <span className="bg-yellow-400 text-black px-4 py-1.5 text-[10px] font-black uppercase rounded-full shadow-lg shadow-yellow-400/20">Step-by-Step</span>
            <h2 className="text-8xl font-black uppercase tracking-tighter leading-none italic">КАК ЗАПУСТИТЬ?</h2>
            <p className="text-neutral-500 text-sm font-bold uppercase tracking-[0.5em] max-w-2xl mx-auto">Инструкция для тех, кто делает это впервые в жизни.</p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {/* ШАГ 1 */}
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-24 h-24 bg-white text-black flex items-center justify-center text-5xl font-black shrink-0 rounded-[32px] shadow-2xl shadow-white/10 rotate-3">1</div>
              <div className="space-y-6 bg-neutral-950 p-12 rounded-[48px] border border-neutral-900 flex-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.93 1.23-5.46 3.62-.51.35-.98.52-1.4.51-.46-.01-1.35-.26-2.01-.48-.81-.27-1.45-.42-1.39-.89.03-.24.36-.49.99-.75 3.88-1.69 6.47-2.8 7.76-3.32 3.69-1.5 4.45-1.76 4.95-1.77.11 0 .36.03.52.16.13.11.17.26.19.37.02.13.02.25 0 .37z"/></svg>
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tight">Создаем лицо бота</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  1. Открой Telegram и в поиске вбей <b>@BotFather</b>.<br/>
                  2. Напиши ему <code>/newbot</code>.<br/>
                  3. Он попросит имя (любое) и юзернейм (должен кончаться на _bot).<br/>
                  4. В ответ он пришлет длинный код — <b>API TOKEN</b>. Скопируй его. Это пароль от твоего бота.
                </p>
                <div className="bg-black/50 p-6 rounded-3xl border border-neutral-900 text-[10px] text-yellow-400 font-bold uppercase tracking-widest">
                  Совет: Не показывай этот токен никому!
                </div>
              </div>
            </div>

            {/* ШАГ 2 */}
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-24 h-24 border-4 border-white text-white flex items-center justify-center text-5xl font-black shrink-0 rounded-[32px] -rotate-3">2</div>
              <div className="space-y-6 bg-neutral-950 p-12 rounded-[48px] border border-neutral-900 flex-1">
                <h3 className="text-3xl font-black uppercase tracking-tight">Где брать ссылки на фильмы?</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  1. Создай в Telegram <b>закрытый канал</b>.<br/>
                  2. Загрузи в него файл фильма (или несколько в разном качестве).<br/>
                  3. Нажми правой кнопкой на сообщение с фильмом и выбери <b>"Copy Post Link"</b> (Копировать ссылку на пост).<br/>
                  4. Эту ссылку вставляй в поле "Где лежит файл" в этой админке.<br/>
                  5. Добавь своего бота в администраторы этого канала, чтобы он мог пересылать файлы.
                </p>
              </div>
            </div>

            {/* ШАГ 3 */}
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-24 h-24 border-4 border-yellow-400 text-yellow-400 flex items-center justify-center text-5xl font-black shrink-0 rounded-[32px] rotate-6">3</div>
              <div className="space-y-6 bg-neutral-950 p-12 rounded-[48px] border border-neutral-900 flex-1">
                <h3 className="text-3xl font-black uppercase tracking-tight italic">Размещаем сайт (Vercel)</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  1. Зайди на <b>Vercel.com</b> (это бесплатно).<br/>
                  2. Создай аккаунт через GitHub или почту.<br/>
                  3. Перетащи папку с этим кодом в окно Vercel.<br/>
                  4. В настройках "Environment Variables" добавь <code>API_KEY</code> и вставь туда ключ от Gemini.<br/>
                  5. Через минуту ты получишь ссылку на свой сайт (напр. <code>my-bot.vercel.app</code>).
                </p>
              </div>
            </div>

            {/* ШАГ 4 */}
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-24 h-24 bg-yellow-400 text-black flex items-center justify-center text-5xl font-black shrink-0 rounded-[32px] -rotate-6">4</div>
              <div className="space-y-6 bg-neutral-950 p-12 rounded-[48px] border border-neutral-900 flex-1">
                <h3 className="text-3xl font-black uppercase tracking-tight">Включаем бота в Telegram</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  1. Снова иди в <b>@BotFather</b>.<br/>
                  2. Напиши <code>/setmenubutton</code>.<br/>
                  3. Выбери своего бота.<br/>
                  4. Отправь ему ссылку на твой сайт, которую дал Vercel.<br/>
                  5. Всё! Теперь когда люди нажмут "Меню" в твоем боте, откроется твой кинотеатр.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-16 text-black rounded-[60px] text-center space-y-8 shadow-[0_50px_100px_rgba(250,204,21,0.2)]">
             <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mx-auto text-4xl mb-4 shadow-2xl">🏆</div>
             <h4 className="text-5xl font-black uppercase italic tracking-tighter">Теперь ты — Владелец!</h4>
             <p className="text-xs font-bold uppercase tracking-[0.3em] leading-relaxed max-w-2xl mx-auto opacity-80">Никакого кода писать больше не нужно. Просто наполняй библиотеку, привлекай людей в бота и зарабатывай на рекламе. Удачи!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
