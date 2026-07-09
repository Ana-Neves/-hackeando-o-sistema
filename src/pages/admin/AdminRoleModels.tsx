import { useState } from 'react';
import { Plus, Edit, Trash, Search, X } from 'lucide-react';
import { useAppContext, RoleModel } from '../../context/AppContext';

export function AdminRoleModels() {
  const { globalRoleModels, setGlobalRoleModels } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RoleModel | null>(null);

  const [formData, setFormData] = useState<Partial<RoleModel>>({
    name: '',
    location: { lat: 0, lng: 0, name: '' },
    trajectory: '',
    quote: '',
    avatar: '',
    background: '',
    challenges: '',
    opportunitiesHelped: [],
    capitals: [],
    fullStory: ''
  });
  
  const [oppHelpedInput, setOppHelpedInput] = useState('');

  const handleOpenNew = () => {
    setFormData({
      name: '',
      location: { lat: -23.55, lng: -46.63, name: '' },
      trajectory: '',
      quote: '',
      avatar: 'https://i.pravatar.cc/150?u='+Date.now(),
      background: '',
      challenges: '',
      opportunitiesHelped: [],
      capitals: [],
      fullStory: ''
    });
    setOppHelpedInput('');
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: RoleModel) => {
    setFormData({ ...item });
    setOppHelpedInput(item.opportunitiesHelped.join(', '));
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta referência?')) {
      setGlobalRoleModels(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    
    const oppsArray = oppHelpedInput.split(',').map(s => s.trim()).filter(s => s !== '');
    const dataToSave = { ...formData, opportunitiesHelped: oppsArray };
    
    if (editingItem) {
      setGlobalRoleModels(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...dataToSave as RoleModel } : i));
    } else {
      const newItem = {
        ...dataToSave,
        id: Date.now(),
      } as RoleModel;
      setGlobalRoleModels(prev => [...prev, newItem]);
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

  const filtered = globalRoleModels.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Referências</h1>
          <p className="text-stone-500 mt-1">Gerencie o Mapa de Referências e as histórias reais.</p>
        </div>
        <button onClick={handleOpenNew} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Nova Referência
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex gap-4 bg-stone-50">
           <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar histórias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg py-2 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-stone-200 bg-white">
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Nome</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Localização</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Trajetória Resumida</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(model => (
              <tr key={model.id} className="border-b border-stone-100 hover:bg-stone-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={model.avatar} alt={model.name} className="w-10 h-10 rounded-full bg-stone-200" />
                    <div className="font-bold text-stone-900">{model.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-stone-600">
                  {model.location.name}
                </td>
                <td className="px-6 py-4 text-sm text-stone-500">
                  {model.trajectory}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleOpenEdit(model)} className="p-2 text-stone-400 hover:text-blue-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(model.id)} className="p-2 text-stone-400 hover:text-red-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-stone-500">
                  Nenhuma referência encontrada.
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
              <h2 className="text-xl font-bold text-stone-900">{editingItem ? 'Editar Referência' : 'Nova Referência'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Nome</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Cidade/Estado (Nome)</label>
                  <input required type="text" value={formData.location?.name || ''} onChange={e => setFormData({...formData, location: { ...formData.location, name: e.target.value } as any})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Trajetória Resumida</label>
                <input required type="text" value={formData.trajectory} onChange={e => setFormData({...formData, trajectory: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: Escola Pública → USP → Trainee" />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">História Completa</label>
                <textarea required value={formData.fullStory} onChange={e => setFormData({...formData, fullStory: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={4}></textarea>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Background (Origem)</label>
                  <textarea required value={formData.background} onChange={e => setFormData({...formData, background: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Desafios</label>
                  <textarea required value={formData.challenges} onChange={e => setFormData({...formData, challenges: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Citação (Quote)</label>
                <input type="text" value={formData.quote} onChange={e => setFormData({...formData, quote: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">URL da Foto</label>
                <input type="text" value={formData.avatar} onChange={e => setFormData({...formData, avatar: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Oportunidades Usadas (Separadas por vírgula)</label>
                <input type="text" value={oppHelpedInput} onChange={e => setOppHelpedInput(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: SISU, FIES, Bolsa Santander" />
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
                  Salvar Referência
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
