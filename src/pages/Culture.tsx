import { useState } from 'react';
import { MapPin, Calendar, Search, X, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CapitalsList } from '../components/CapitalsList';
import { useResources } from '../hooks/useResources';
import { useProfile } from '../hooks/useProfile';

export function Culture() {
  const navigate = useNavigate();
  const { data: user } = useProfile();
  const userProfile = user?.profile;
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [activeState, setActiveState] = useState('Todos');

  const categories = ['Todas', 'Museus', 'Livros/Literatura', 'Cinema/Filmes', 'Cursos e Workshops', 'Música', 'Eventos Culturais', 'Visitas Virtuais'];
  const states = ['Todos', 'Online', 'SP', 'RS', 'RJ', 'BA', 'Perto de mim'];

  const getQueryState = () => {
    if (activeState === 'Perto de mim') return userProfile?.state;
    if (activeState === 'Todos') return undefined;
    return activeState;
  };

  const isOnline = activeState === 'Online' || activeState === 'Perto de mim' ? true : undefined;

  const { data: resources, isLoading, isError } = useResources({
    type: 'CULTURAL',
    search: searchTerm || undefined,
    category: activeCategory !== 'Todas' ? activeCategory : undefined,
    state: getQueryState(),
    online: isOnline,
  });

  const clearFilters = () => {
    setSearchTerm('');
    setActiveCategory('Todas');
    setActiveState('Todos');
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Cultura & Inspiração</h1>
        <p className="text-stone-500 max-w-2xl">
          Expanda seu repertório e seu Capital Cultural. Acesse museus, livros, filmes e cursos gratuitamente.
        </p>
        {activeState === 'Perto de mim' && (
          <p className="text-amber-600 font-bold text-sm mt-2">✨ Mostrando oportunidades online ou perto de {userProfile?.city}</p>
        )}
      </header>

      {/* Filters Section */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar por nome ou cidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={activeState}
              onChange={(e) => setActiveState(e.target.value)}
              className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              {states.map(state => <option key={state} value={state}>{state === 'Todos' ? 'Localização' : state}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-stone-100">
           <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 hide-scrollbar flex-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-stone-900 text-white' 
                    : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          {(activeCategory !== 'Todas' || activeState !== 'Todos' || searchTerm) && (
            <button 
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors"
            >
              <X className="w-4 h-4" /> Limpar Filtros
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[30vh]">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-stone-500 bg-white rounded-3xl border border-stone-200">
          Ocorreu um erro ao carregar os recursos culturais.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources?.map((event, i) => {
            const mappedCapitals = event.relatedCapitals?.map(rc => rc.capitalType.name) || [];
            return (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/app/cultura/${event.id}`)}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all group flex flex-col cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={event.image || 'https://images.unsplash.com/photo-1572945763079-0db7cd7bbbe7?w=500&q=80'} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider bg-black/40 px-2 py-1 rounded mb-2 inline-block backdrop-blur-sm">{event.category}</span>
                    <h3 className="font-bold text-xl text-white leading-tight">{event.title}</h3>
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs font-bold text-stone-500 uppercase tracking-wider mb-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.online ? 'Online' : event.city || event.state || 'Brasil'}</span>
                    {(event.startDate || event.endDate) && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(event.startDate || event.endDate || '').toLocaleDateString('pt-BR')}</span>}
                  </div>
                  
                  <p className="text-stone-600 text-sm mb-6 flex-1 line-clamp-3">{event.description}</p>
                  {mappedCapitals.length > 0 && <div className="mb-6"><p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p><CapitalsList capitals={mappedCapitals} showName={false} /></div>}
                  
                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-2 py-1 rounded-md">{event.access?.split('-')[0] || 'Acesso Livre'}</span>
                    <div className="flex items-center gap-3">
                      {event.link && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); window.open(event.link, '_blank'); }} 
                          className="text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Acessar
                        </button>
                      )}
                      <span className="text-sm font-bold text-blue-600 group-hover:text-blue-800 transition-colors">
                        Detalhes
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {resources && resources.length === 0 && !isLoading && (
        <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
          <p className="text-stone-500 mb-2">Nenhuma oportunidade encontrada com os filtros selecionados.</p>
          <button onClick={clearFilters} className="text-blue-600 font-bold hover:underline">Limpar filtros</button>
        </div>
      )}
    </div>
  );
}
