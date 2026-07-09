import { useParams, useNavigate, Link } from 'react-router-dom';
import { USER_DATA } from '../data/mockData';
import { CapitalsList } from '../components/CapitalsList';
import { ArrowLeft, MapPin, Quote, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export function RoleModelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { globalRoleModels } = useAppContext();
  const model = globalRoleModels.find(m => m.id === Number(id));

  if (!model) return <div className="p-8">História não encontrada.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao Mapa
      </button>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 border border-stone-200 text-center shadow-sm"
          >
            <img 
              src={model.avatar} 
              alt={model.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-stone-50 mx-auto mb-4 shadow-sm"
            />
            <h1 className="text-2xl font-bold text-stone-900">{model.name}</h1>
            <p className="text-stone-500 font-medium flex items-center justify-center gap-1 mt-1">
              <MapPin className="w-4 h-4" /> {model.location.name}
            </p>
          </motion.div>
          
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-3 text-sm uppercase tracking-wider">Oportunidades Usadas</h3>
            <ul className="space-y-3">
              {(model.opportunitiesHelped || []).map((opp, i) => (
                <li key={i} className="flex items-center justify-between text-emerald-800 text-sm font-medium bg-white px-3 py-2 rounded-lg shadow-sm">
                  {opp}
                  <Link to="/app/radar" className="text-emerald-500 hover:text-emerald-700">
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="relative bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
            <Quote className="w-12 h-12 text-stone-100 absolute top-6 right-6" />
            <h2 className="text-xl font-bold text-stone-900 mb-4">A Trajetória</h2>
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 font-medium text-stone-700 mb-6 flex items-center gap-2 flex-wrap">
              {model.trajectory.split('→').map((step, i, arr) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="bg-white px-3 py-1 rounded-lg shadow-sm border border-stone-200">{step.trim()}</span>
                  {i < arr.length - 1 && <ArrowLeft className="w-4 h-4 text-stone-400 rotate-180" />}
                </span>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-stone-900 mb-2">De onde partiu</h3>
                <p className="text-stone-600 leading-relaxed">{model.background}</p>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-2">Desafios</h3>
                <p className="text-stone-600 leading-relaxed">{model.challenges}</p>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-2">A História Completa</h3>
                <p className="text-stone-600 leading-relaxed">{model.fullStory}</p>
              </div>
              
              {model.capitals && (
                <div className="mt-8 pt-6 border-t border-stone-100">
                  <h3 className="font-bold text-stone-900 mb-3 text-sm uppercase tracking-wider">Este conteúdo desenvolve:</h3>
                  <CapitalsList capitals={model.capitals} showName={true} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
