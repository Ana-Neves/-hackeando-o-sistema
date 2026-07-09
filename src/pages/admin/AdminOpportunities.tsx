import { useState } from 'react';
import { Plus, Edit, Trash, Search, X } from 'lucide-react';
import { useAppContext, Opportunity } from '../../context/AppContext';

export function AdminOpportunities() {
  const { globalOpportunities, setGlobalOpportunities } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpp, setEditingOpp] = useState<Opportunity | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Opportunity>>({
    title: '',
    organization: '',
    deadline: '',
    match: 100,
    type: 'Bolsa de Estudos',
    tags: [],
    capitals: [],
    description: '',
    fullDescription: '',
    requirements: [],
  });

  const handleOpenNew = () => {
    setFormData({
      title: '',
      organization: '',
      deadline: '',
      match: 100,
      type: 'Bolsa de Estudos',
      tags: [],
      capitals: [],
      description: '',
      fullDescription: '',
      requirements: [],
    });
    setEditingOpp(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (opp: Opportunity) => {
    setFormData({ ...opp });
    setEditingOpp(opp);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta oportunidade?')) {
      setGlobalOpportunities(prev => prev.filter(o => o.id !== id));
    }
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (editingOpp) {
      setGlobalOpportunities(prev => prev.map(o => o.id === editingOpp.id ? { ...o, ...formData as Opportunity } : o));
    } else {
      const newOpp = {
        ...formData,
        id: Date.now(), // Generate a fake ID
      } as Opportunity;
      setGlobalOpportunities(prev => [...prev, newOpp]);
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

  const filtered = globalOpportunities.filter(opp => 
    opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    opp.organization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Oportunidades</h1>
          <p className="text-stone-500 mt-1">Gerencie as oportunidades do Radar.</p>
        </div>
        <button onClick={handleOpenNew} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Nova Oportunidade
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex gap-4 bg-stone-50">
           <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar oportunidades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg py-2 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-stone-200 bg-white">
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Título</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Categoria</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Prazo</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(opp => (
              <tr key={opp.id} className="border-b border-stone-100 hover:bg-stone-50">
                <td className="px-6 py-4">
                  <div className="font-bold text-stone-900">{opp.title}</div>
                  <div className="text-sm text-stone-500">{opp.organization}</div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-stone-100 text-stone-600 px-2 py-1 rounded-md">{opp.type}</span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-stone-600">{opp.deadline}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleOpenEdit(opp)} className="p-2 text-stone-400 hover:text-blue-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(opp.id)} className="p-2 text-stone-400 hover:text-red-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-stone-500">
                  Nenhuma oportunidade encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-stone-900">{editingOpp ? 'Editar Oportunidade' : 'Nova Oportunidade'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Título</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Organização</label>
                  <input required type="text" value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Categoria</label>
                  <select required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                    <option value="Bolsa de Estudos">Bolsa de Estudos</option>
                    <option value="Curso Livre">Curso</option>
                    <option value="Estágio">Estágio</option>
                    <option value="Liderança">Liderança / Evento</option>
                    <option value="Cultura">Atividade Cultural</option>
                    <option value="Saúde Mental">Apoio Emocional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Prazo de Inscrição</label>
                  <input required type="text" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: 15 Out 2026" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Descrição Curta</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Descrição Completa</label>
                <textarea required value={formData.fullDescription} onChange={e => setFormData({...formData, fullDescription: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={4}></textarea>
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
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors border ${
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

              <div className="pt-6 border-t border-stone-100 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-3 font-bold bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-xl transition-colors">
                  Salvar Oportunidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
