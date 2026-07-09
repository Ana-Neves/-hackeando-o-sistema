import { useState } from 'react';
import { Plus, Edit, Trash, Search, X, Copy, Archive, Eye } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export interface Mission {
  id: number;
  title: string;
  description: string;
  objective: string;
  status: 'Rascunho' | 'Publicado' | 'Arquivado';
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  capitals: string[];
  estimatedDuration: string;
  workshopDay: 'Dia 1' | 'Dia 2' | 'Dia 3' | 'Dia 4' | 'Dia 5';
  xp: number;
  completionCriteria: string;
  suggestedNextMission: string;
  relatedOpportunities: string;
  relatedCulture: string;
  relatedEmotional: string;
}

const initialMissions: Mission[] = [
  {
    id: 1,
    title: 'Desvendando o SISU',
    description: 'Aprenda como funciona a nota de corte e as opções do SISU.',
    objective: 'Entender o sistema de cotas e notas de corte.',
    status: 'Publicado',
    difficulty: 'Fácil',
    capitals: ['cultural', 'simbolico'],
    estimatedDuration: '30 min',
    workshopDay: 'Dia 1',
    xp: 50,
    completionCriteria: 'Ler o guia e responder o quiz',
    suggestedNextMission: 'Descobrindo o FIES',
    relatedOpportunities: 'SISU 2024',
    relatedCulture: '',
    relatedEmotional: ''
  },
  {
    id: 2,
    title: 'Mapeando seus Objetivos',
    description: 'Defina metas claras para o seu próximo ano acadêmico.',
    objective: 'Criar um plano de ação pessoal.',
    status: 'Rascunho',
    difficulty: 'Médio',
    capitals: ['simbolico', 'emocional'],
    estimatedDuration: '45 min',
    workshopDay: 'Dia 2',
    xp: 100,
    completionCriteria: 'Preencher a planilha de objetivos',
    suggestedNextMission: '',
    relatedOpportunities: '',
    relatedCulture: 'Guia de Autoconhecimento',
    relatedEmotional: 'Apoio Psicológico Estudantil'
  }
];

export function AdminMissions() {
  const [missions, setMissions] = useState<Mission[]>(initialMissions);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Mission | null>(null);

  const [formData, setFormData] = useState<Partial<Mission>>({
    title: '',
    description: '',
    objective: '',
    status: 'Rascunho',
    difficulty: 'Fácil',
    capitals: [],
    estimatedDuration: '',
    workshopDay: 'Dia 1',
    xp: 50,
    completionCriteria: '',
    suggestedNextMission: '',
    relatedOpportunities: '',
    relatedCulture: '',
    relatedEmotional: ''
  });

  const handleOpenNew = () => {
    setFormData({
      title: '',
      description: '',
      objective: '',
      status: 'Rascunho',
      difficulty: 'Fácil',
      capitals: [],
      estimatedDuration: '',
      workshopDay: 'Dia 1',
      xp: 50,
      completionCriteria: '',
      suggestedNextMission: '',
      relatedOpportunities: '',
      relatedCulture: '',
      relatedEmotional: ''
    });
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: Mission) => {
    setFormData({ ...item });
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta missão?')) {
      setMissions(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleDuplicate = (item: Mission) => {
    const newItem = { ...item, id: Date.now(), title: `${item.title} (Cópia)`, status: 'Rascunho' as const };
    setMissions(prev => [...prev, newItem]);
  };

  const handleArchive = (id: number) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, status: 'Arquivado' } : m));
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (editingItem) {
      setMissions(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...formData as Mission } : i));
    } else {
      const newItem = {
        ...formData,
        id: Date.now(),
      } as Mission;
      setMissions(prev => [...prev, newItem]);
    }
    setIsModalOpen(false);
  };

  const toggleCapital = (cap: string) => {
    const current = formData.capitals || [];
    if (current.includes(cap)) {
      setFormData({ ...formData, capitals: current.filter(c => c !== cap) });
    } else {
      setFormData({ ...formData, capitals: [...current, cap] });
    }
  };

  const filtered = missions.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Todos' || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Missões & Trilhas</h1>
          <p className="text-stone-500 mt-1">Gerencie a jornada de gamificação e workshops.</p>
        </div>
        <button onClick={handleOpenNew} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Nova Missão
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 bg-stone-50">
           <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar missões..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg py-2 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-stone-300 rounded-lg py-2 px-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            <option value="Todos">Status: Todos</option>
            <option value="Publicado">Publicado</option>
            <option value="Rascunho">Rascunho</option>
            <option value="Arquivado">Arquivado</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="border-b border-stone-200 bg-white">
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Missão</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Dificuldade / XP</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Workshop</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Status</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(mission => (
                <tr key={mission.id} className="border-b border-stone-100 hover:bg-stone-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-stone-900">{mission.title}</div>
                    <div className="text-sm text-stone-500 line-clamp-1">{mission.objective}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="font-medium text-stone-900">{mission.difficulty}</div>
                    <div className="text-stone-500">{mission.xp} XP • {mission.estimatedDuration}</div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-stone-600">
                    {mission.workshopDay}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`font-medium px-3 py-1 rounded-full border ${
                      mission.status === 'Publicado' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      mission.status === 'Rascunho' ? 'bg-stone-100 text-stone-700 border-stone-200' :
                      'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {mission.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => {}} className="p-2 text-stone-400 hover:text-stone-900 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Preview">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDuplicate(mission)} className="p-2 text-stone-400 hover:text-stone-900 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Duplicar">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleOpenEdit(mission)} className="p-2 text-stone-400 hover:text-blue-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Editar">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleArchive(mission.id)} className="p-2 text-stone-400 hover:text-amber-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Arquivar">
                        <Archive className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(mission.id)} className="p-2 text-stone-400 hover:text-red-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Excluir">
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-stone-500">
                    Nenhuma missão encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-stone-900">{editingItem ? 'Editar Missão' : 'Nova Missão'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-8">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <h3 className="font-bold text-stone-900 border-b border-stone-100 pb-2">Informações Básicas</h3>
                  
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Título da Missão</label>
                    <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Descrição (O que é)</label>
                    <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Objetivo (Por que fazer)</label>
                    <textarea required value={formData.objective} onChange={e => setFormData({...formData, objective: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Status</label>
                      <select required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                        <option value="Rascunho">Rascunho</option>
                        <option value="Publicado">Publicado</option>
                        <option value="Arquivado">Arquivado</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Dificuldade</label>
                      <select required value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value as any})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                        <option value="Fácil">Fácil</option>
                        <option value="Médio">Médio</option>
                        <option value="Difícil">Difícil</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Dia do Workshop</label>
                      <select required value={formData.workshopDay} onChange={e => setFormData({...formData, workshopDay: e.target.value as any})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                        <option value="Dia 1">Dia 1</option>
                        <option value="Dia 2">Dia 2</option>
                        <option value="Dia 3">Dia 3</option>
                        <option value="Dia 4">Dia 4</option>
                        <option value="Dia 5">Dia 5</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Tempo Estimado</label>
                      <input required type="text" placeholder="Ex: 30 min" value={formData.estimatedDuration} onChange={e => setFormData({...formData, estimatedDuration: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="font-bold text-stone-900 border-b border-stone-100 pb-2">Configurações & Recompensas</h3>

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">XP de Recompensa</label>
                    <input required type="number" value={formData.xp} onChange={e => setFormData({...formData, xp: Number(e.target.value)})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Critérios de Conclusão</label>
                    <textarea required value={formData.completionCriteria} onChange={e => setFormData({...formData, completionCriteria: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Capitais Relacionados</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'economico', label: '💰 Econômico' },
                        { id: 'cultural', label: '📚 Cultural' },
                        { id: 'social', label: '🤝 Social' },
                        { id: 'simbolico', label: '🏅 Simbólico' },
                        { id: 'emocional', label: '❤️ Emocional' }
                      ].map(cap => (
                        <button
                          key={cap.id}
                          type="button"
                          onClick={() => toggleCapital(cap.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                            formData.capitals?.includes(cap.id) 
                              ? 'bg-amber-100 border-amber-200 text-amber-800' 
                              : 'bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100'
                          }`}
                        >
                          {cap.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-stone-100">
                    <h4 className="font-bold text-sm text-stone-900">Links Sugeridos</h4>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Próxima Missão (Nome ou ID)</label>
                      <input type="text" value={formData.suggestedNextMission} onChange={e => setFormData({...formData, suggestedNextMission: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Oportunidades Relacionadas (IDs)</label>
                      <input type="text" value={formData.relatedOpportunities} onChange={e => setFormData({...formData, relatedOpportunities: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Cultura Relacionada (IDs)</label>
                      <input type="text" value={formData.relatedCulture} onChange={e => setFormData({...formData, relatedCulture: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Emocional Relacionado (IDs)</label>
                      <input type="text" value={formData.relatedEmotional} onChange={e => setFormData({...formData, relatedEmotional: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                    </div>
                  </div>

                </div>
              </div>

              <div className="pt-6 border-t border-stone-100 flex justify-end gap-3 sticky bottom-0 bg-white p-4 -m-6 mt-0 rounded-b-3xl">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-3 font-bold bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-xl transition-colors">
                  Salvar Missão
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
