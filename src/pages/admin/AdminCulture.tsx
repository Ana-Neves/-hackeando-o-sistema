import { useState } from 'react';
import { Plus, Edit, Trash, Search, X } from 'lucide-react';
import { useAppContext, CultureEvent } from '../../context/AppContext';

export function AdminCulture() {
  const { globalCulture, setGlobalCulture } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CultureEvent | null>(null);

  const [formData, setFormData] = useState<Partial<CultureEvent>>({
    title: '',
    category: 'Museus',
    state: '',
    city: '',
    date: '',
    description: '',
    fullDescription: '',
    whoCan: '',
    access: '',
    link: '',
    capitals: [],
    image: '',
  });

  const handleOpenNew = () => {
    setFormData({
      title: '',
      category: 'Museus',
      state: '',
      city: '',
      date: '',
      description: '',
      fullDescription: '',
      whoCan: '',
      access: '',
      link: '',
      capitals: [],
      image: '',
    });
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: CultureEvent) => {
    setFormData({ ...item });
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este recurso?')) {
      setGlobalCulture(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (editingItem) {
      setGlobalCulture(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...formData as CultureEvent } : i));
    } else {
      const newItem = {
        ...formData,
        id: Date.now(),
      } as CultureEvent;
      setGlobalCulture(prev => [...prev, newItem]);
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

  const filtered = globalCulture.filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Cultura & Inspiração</h1>
          <p className="text-stone-500 mt-1">Gerencie os recursos culturais e eventos.</p>
        </div>
        <button onClick={handleOpenNew} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Novo Recurso Cultural
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex gap-4 bg-stone-50">
           <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar recursos..."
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
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Local / Estado</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(event => (
              <tr key={event.id} className="border-b border-stone-100 hover:bg-stone-50">
                <td className="px-6 py-4">
                  <div className="font-bold text-stone-900">{event.title}</div>
                  <div className="text-sm text-stone-500 line-clamp-1">{event.description}</div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-purple-50 text-purple-700 font-medium px-3 py-1 rounded-full border border-purple-100">{event.category}</span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-stone-600">
                  {event.state === 'Online' ? 'Online' : `${event.city} - ${event.state}`}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleOpenEdit(event)} className="p-2 text-stone-400 hover:text-blue-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(event.id)} className="p-2 text-stone-400 hover:text-red-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-stone-500">
                  Nenhum recurso encontrado.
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
              <h2 className="text-xl font-bold text-stone-900">{editingItem ? 'Editar Recurso Cultural' : 'Novo Recurso Cultural'}</h2>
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
                  <label className="block text-sm font-bold text-stone-700 mb-2">Categoria</label>
                  <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                    <option value="Museus">Museus</option>
                    <option value="Livros/Literatura">Livros/Literatura</option>
                    <option value="Cinema/Filmes">Cinema/Filmes</option>
                    <option value="Música">Música</option>
                    <option value="Cursos e Workshops">Cursos e Workshops</option>
                    <option value="Eventos">Eventos</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Estado</label>
                  <input type="text" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: SP, RJ ou Online" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Cidade</label>
                  <input type="text" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Data / Frequência</label>
                  <input type="text" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Descrição Curta</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Link Externo</label>
                <input type="text" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">URL da Imagem</label>
                <input type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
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
                  Salvar Recurso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
