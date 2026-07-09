import { useState } from 'react';
import { Plus, Edit, Trash, Search, X } from 'lucide-react';
import { useAppContext, EmotionalResource } from '../../context/AppContext';

export function AdminEmotional() {
  const { globalEmotional, setGlobalEmotional } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EmotionalResource | null>(null);

  const [formData, setFormData] = useState<Partial<EmotionalResource>>({
    title: '',
    location: '',
    description: '',
    fullDescription: '',
    typeOfSupport: 'Atendimento Psicológico',
    whoCan: '',
    howToParticipate: '',
    access: '',
    tags: [],
    capitals: ['emocional'],
    link: ''
  });

  const handleOpenNew = () => {
    setFormData({
      title: '',
      location: '',
      description: '',
      fullDescription: '',
      typeOfSupport: 'Atendimento Psicológico',
      whoCan: '',
      howToParticipate: '',
      access: '',
      tags: [],
      capitals: ['emocional'],
      link: ''
    });
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: EmotionalResource) => {
    setFormData({ ...item });
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este recurso?')) {
      setGlobalEmotional(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (editingItem) {
      setGlobalEmotional(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...formData as EmotionalResource } : i));
    } else {
      const newItem = {
        ...formData,
        id: Date.now(),
      } as EmotionalResource;
      setGlobalEmotional(prev => [...prev, newItem]);
    }
    setIsModalOpen(false);
  };

  const filtered = globalEmotional.filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Capital Emocional</h1>
          <p className="text-stone-500 mt-1">Gerencie os recursos de saúde mental e inteligência emocional.</p>
        </div>
        <button onClick={handleOpenNew} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Novo Recurso Emocional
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
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Tipo de Apoio</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Local</th>
              <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(resource => (
              <tr key={resource.id} className="border-b border-stone-100 hover:bg-stone-50">
                <td className="px-6 py-4">
                  <div className="font-bold text-stone-900">{resource.title}</div>
                  <div className="text-sm text-stone-500 line-clamp-1">{resource.description}</div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-rose-50 text-rose-700 font-medium px-3 py-1 rounded-full border border-rose-100">{resource.typeOfSupport}</span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-stone-600">
                  {resource.location}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleOpenEdit(resource)} className="p-2 text-stone-400 hover:text-blue-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(resource.id)} className="p-2 text-stone-400 hover:text-red-600 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm">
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
              <h2 className="text-xl font-bold text-stone-900">{editingItem ? 'Editar Recurso Emocional' : 'Novo Recurso Emocional'}</h2>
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
                  <label className="block text-sm font-bold text-stone-700 mb-2">Tipo de Apoio</label>
                  <select required value={formData.typeOfSupport} onChange={e => setFormData({...formData, typeOfSupport: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                    <option value="Atendimento Psicológico">Atendimento Psicológico</option>
                    <option value="Apoio Emocional de Urgência">Apoio de Urgência</option>
                    <option value="Material Educativo / Autoajuda">Guia/Material</option>
                    <option value="Grupo de Apoio">Grupo de Apoio</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Local / Instituição</label>
                  <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: Brasil, Universidades" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Link Externo</label>
                  <input type="text" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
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
