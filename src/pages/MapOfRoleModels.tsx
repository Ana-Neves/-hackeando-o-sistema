import { USER_DATA } from '../data/mockData';
import { MapPin, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CapitalsList } from '../components/CapitalsList';
import { useAppContext } from '../context/AppContext';

export function MapOfRoleModels() {
  const navigate = useNavigate();
  const { globalRoleModels } = useAppContext();

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Mapa de Referências</h1>
        <p className="text-stone-500 max-w-2xl">
          Pessoas reais que hackearam o sistema. Inspire-se com trajetórias de estudantes de escolas públicas de todo o Brasil.
        </p>
      </header>

      {/* Decorative Map Header (Simplified representation) */}
      <div className="bg-stone-900 rounded-3xl p-8 relative overflow-hidden flex items-center justify-center min-h-[200px]">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="relative z-10 text-center">
          <MapPin className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white">Explorando o Brasil</h2>
          <p className="text-stone-400 text-sm mt-2">Clique nos perfis abaixo para conhecer as histórias.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {globalRoleModels.map((model, i) => (
          <motion.div 
            key={model.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(`/app/mapa/${model.id}`)}
            className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 mb-4">
              <img 
                src={model.avatar} 
                alt={model.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-stone-100 group-hover:border-emerald-200 transition-colors"
              />
              <div>
                <h3 className="font-bold text-lg text-stone-900 group-hover:text-emerald-700 transition-colors">{model.name}</h3>
                <p className="text-stone-500 text-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {model.location.name}
                </p>
                {model.capitals && <div className="mt-2"><p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p><CapitalsList capitals={model.capitals} showName={false} /></div>}
              </div>
            </div>
            
            <div className="bg-stone-50 rounded-xl p-4 mb-4">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 block">Trajetória</span>
              <p className="text-sm font-medium text-stone-700">{model.trajectory}</p>
            </div>

            <div className="relative">
              <Quote className="w-6 h-6 text-emerald-100 absolute -top-2 -left-2 -z-10" />
              <p className="text-stone-600 text-sm italic relative z-10">"{model.quote}"</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
