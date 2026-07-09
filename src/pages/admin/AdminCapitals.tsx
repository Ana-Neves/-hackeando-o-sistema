import { useState } from 'react';
import { Edit, X, PieChart, Activity, BookOpen, Users, Medal, Heart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export interface CapitalDef {
  id: string;
  name: string;
  description: string;
  explanation: string;
  color: string;
  iconName: string;
}

const initialCapitals: CapitalDef[] = [
  {
    id: 'economico',
    name: 'Capital Econômico',
    description: 'Recursos financeiros e materiais.',
    explanation: 'Dinheiro, bolsas de estudo, auxílios, moradia, alimentação e materiais básicos. É a base material para se sustentar durante os estudos.',
    color: 'bg-green-100 text-green-700 border-green-200',
    iconName: 'Activity'
  },
  {
    id: 'cultural',
    name: 'Capital Cultural',
    description: 'Conhecimentos, repertório e habilidades.',
    explanation: 'Livros que você leu, filmes, museus, idiomas que fala, e como você se expressa. O sistema valoriza um certo tipo de cultura, e precisamos aprender a navegar nela.',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    iconName: 'BookOpen'
  },
  {
    id: 'social',
    name: 'Capital Social',
    description: 'Rede de contatos e relacionamentos.',
    explanation: 'Quem você conhece. Amigos, professores, mentores e profissionais que podem te abrir portas, indicar para vagas ou dar bons conselhos.',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    iconName: 'Users'
  },
  {
    id: 'simbolico',
    name: 'Capital Simbólico',
    description: 'Reconhecimento, status e prestígio.',
    explanation: 'O peso do seu currículo. Diplomas de instituições reconhecidas, prêmios, certificados e a credibilidade que a sociedade te dá.',
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    iconName: 'Medal'
  },
  {
    id: 'emocional',
    name: 'Capital Emocional',
    description: 'Saúde mental e resiliência.',
    explanation: 'Sua capacidade de lidar com frustrações, pressão, síndrome do impostor e o cansaço. É a base que sustenta todos os outros capitais na nossa jornada.',
    color: 'bg-rose-100 text-rose-700 border-rose-200',
    iconName: 'Heart'
  }
];

export function AdminCapitals() {
  const [capitals, setCapitals] = useState<CapitalDef[]>(initialCapitals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CapitalDef | null>(null);
  
  const { globalOpportunities, globalCulture, globalEmotional } = useAppContext();

  const handleOpenEdit = (item: CapitalDef) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (editingItem) {
      setCapitals(prev => prev.map(c => c.id === editingItem.id ? editingItem : c));
    }
    setIsModalOpen(false);
  };

  const getStats = (capId: string) => {
    const opps = globalOpportunities.filter(o => o.tags?.includes(capId) || o.type === capId).length;
    const cult = globalCulture.filter(c => c.capitals?.includes(capId)).length;
    const emo = globalEmotional.filter(e => e.capitals?.includes(capId)).length;
    // Mock missions for now
    const missions = capId === 'emocional' ? 2 : capId === 'cultural' ? 4 : 3;
    
    return {
      opps,
      cult,
      emo,
      missions,
      total: opps + cult + emo + missions
    };
  };

  const IconComponent = ({ name, className }: { name: string, className?: string }) => {
    switch (name) {
      case 'Activity': return <Activity className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Users': return <Users className={className} />;
      case 'Medal': return <Medal className={className} />;
      case 'Heart': return <Heart className={className} />;
      default: return <PieChart className={className} />;
    }
  };

  // Simple visualization calculation
  const totalResourcesOverall = capitals.reduce((acc, cap) => acc + getStats(cap.id).total, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-stone-900">Metodologia: Os 5 Capitais</h1>
        <p className="text-stone-500 mt-1">Gerencie a espinha dorsal educacional da plataforma.</p>
      </header>

      {/* Visualization */}
      <div className="bg-stone-900 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="relative z-10">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-amber-400" />
            Distribuição de Recursos Atuais
          </h2>
          <div className="space-y-4">
            {capitals.map(cap => {
              const stats = getStats(cap.id);
              const percent = totalResourcesOverall > 0 ? Math.round((stats.total / totalResourcesOverall) * 100) : 0;
              return (
                <div key={cap.id} className="flex items-center gap-4">
                  <div className="w-48 text-stone-300 font-medium text-sm flex items-center gap-2">
                    <IconComponent name={cap.iconName} className="w-4 h-4" />
                    {cap.name}
                  </div>
                  <div className="flex-1 bg-stone-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full rounded-full" 
                      style={{ 
                        width: `${percent}%`,
                        backgroundColor: cap.color.includes('green') ? '#34d399' : cap.color.includes('purple') ? '#c084fc' : cap.color.includes('blue') ? '#60a5fa' : cap.color.includes('amber') ? '#fbbf24' : '#fb7185'
                      }} 
                    />
                  </div>
                  <div className="w-16 text-right text-stone-400 text-sm font-bold">{percent}%</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capitals.map(cap => {
          const stats = getStats(cap.id);
          return (
            <div key={cap.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col">
              <div className={`p-6 border-b ${cap.color.split(' ')[2]} ${cap.color.split(' ')[0]}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-white/50 backdrop-blur-sm ${cap.color.split(' ')[1]}`}>
                     <IconComponent name={cap.iconName} className="w-6 h-6" />
                  </div>
                  <button onClick={() => handleOpenEdit(cap)} className="p-2 bg-white/50 hover:bg-white rounded-lg transition-colors" title="Editar">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
                <h3 className={`text-xl font-bold ${cap.color.split(' ')[1]}`}>{cap.name}</h3>
                <p className={`text-sm mt-1 opacity-80 ${cap.color.split(' ')[1]}`}>{cap.description}</p>
              </div>
              <div className="p-6 flex-1 bg-stone-50">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <div className="text-2xl font-bold text-stone-900">{stats.opps}</div>
                    <div className="text-xs font-bold text-stone-400 uppercase">Oportunidades</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <div className="text-2xl font-bold text-stone-900">{stats.missions}</div>
                    <div className="text-xs font-bold text-stone-400 uppercase">Missões</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <div className="text-2xl font-bold text-stone-900">{stats.cult}</div>
                    <div className="text-xs font-bold text-stone-400 uppercase">Cultura</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <div className="text-2xl font-bold text-stone-900">{stats.emo}</div>
                    <div className="text-xs font-bold text-stone-400 uppercase">Emocional</div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-400 uppercase mb-2">Explicação Educacional</h4>
                  <p className="text-sm text-stone-600 line-clamp-3">{cap.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-xl">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-stone-900">Editar {editingItem.name}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Nome do Capital</label>
                <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Descrição Curta</label>
                <input required type="text" value={editingItem.description} onChange={e => setEditingItem({...editingItem, description: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Explicação Educacional (Para Alunos)</label>
                <textarea required value={editingItem.explanation} onChange={e => setEditingItem({...editingItem, explanation: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={4}></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-bold text-stone-700 mb-2">Classes de Cor (Tailwind)</label>
                   <input required type="text" value={editingItem.color} onChange={e => setEditingItem({...editingItem, color: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500 font-mono text-sm" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-stone-700 mb-2">Ícone (Lucide)</label>
                   <select value={editingItem.iconName} onChange={e => setEditingItem({...editingItem, iconName: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                     <option value="Activity">Activity</option>
                     <option value="BookOpen">BookOpen</option>
                     <option value="Users">Users</option>
                     <option value="Medal">Medal</option>
                     <option value="Heart">Heart</option>
                   </select>
                </div>
              </div>

              <div className="pt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-3 font-bold bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-xl transition-colors">
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
