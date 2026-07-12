import { Heart, MapPin, ChevronRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CapitalsList } from '../components/CapitalsList';
import { useResources } from '../hooks/useResources';

export function Emotional() {
  const navigate = useNavigate();
  
  const { data: resources, isLoading, isError } = useResources({ type: 'EMOTIONAL' });

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Meu Equilíbrio</h1>
        <p className="text-stone-500 max-w-2xl">
          Recursos para cuidar da sua saúde mental, inteligência emocional e autoconfiança.
        </p>
      </header>

      <div className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-3xl p-8 border border-rose-100 flex flex-col md:flex-row items-center gap-8 mb-8">
        <div className="w-24 h-24 bg-rose-200 rounded-full flex items-center justify-center shrink-0">
          <Heart className="w-12 h-12 text-rose-500" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Hackear o sistema também é cuidar da mente</h2>
          <p className="text-stone-600">A jornada é desafiadora, mas você não está sozinho. Aqui você encontra apoio psicológico acessível e ferramentas para lidar com a ansiedade nos estudos.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[30vh]">
          <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-stone-500 bg-white rounded-3xl border border-stone-200">
          Ocorreu um erro ao carregar os recursos.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {resources?.map((resource, i) => {
            const mappedCapitals = resource.relatedCapitals?.map(rc => rc.capitalType.name) || [];
            
            return (
              <motion.div 
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/app/equilibrio/${resource.id}`)}
                className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md hover:border-rose-300 transition-all group flex flex-col cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-xl text-stone-900 group-hover:text-rose-600 transition-colors pr-4">{resource.title}</h3>
                  <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center shrink-0 group-hover:bg-rose-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-rose-500" />
                  </div>
                </div>
                
                <p className="text-stone-500 text-sm flex items-center gap-1 font-medium mb-3">
                  <MapPin className="w-4 h-4" /> {resource.online ? 'Online' : resource.city || resource.state || 'Brasil'}
                </p>
                
                <p className="text-stone-600 text-sm mb-6 flex-1 leading-relaxed line-clamp-3">{resource.description}</p>
                {mappedCapitals.length > 0 && <div className="mb-6"><p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p><CapitalsList capitals={mappedCapitals} showName={false} /></div>}
                
                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <span className="text-xs font-semibold text-stone-500">{resource.category}</span>
                  <div className="flex items-center gap-3">
                    {resource.link && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); window.open(resource.link, '_blank'); }} 
                        className="text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Acessar
                      </button>
                    )}
                    <div className="flex gap-2">
                      {resource.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="bg-rose-50 text-rose-700 px-2 py-1 rounded-md text-xs font-bold truncate max-w-[80px]">
                          {tag}
                        </span>
                      ))}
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
          <p className="text-stone-500 mb-2">Nenhum recurso encontrado.</p>
        </div>
      )}
    </div>
  );
}
