import React, { useState } from 'react';
import { useAdminCapitals } from '../../hooks/useAdmin';
import { Trash2, Edit, Plus } from 'lucide-react';

export function AdminCapitals() {
  const { capitalsQuery, createCapital, updateCapital, deleteCapital } = useAdminCapitals();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', icon: '' });

  if (capitalsQuery.isLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (capitalsQuery.isError) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erro ao carregar capitais.
        </div>
      </div>
    );
  }

  const capitals = capitalsQuery.data || [];

  const handleEdit = (cap: any) => {
    setIsEditing(cap.id);
    setFormData({ name: cap.name, description: cap.description || '', icon: cap.icon || '' });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setFormData({ name: '', description: '', icon: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && isEditing !== 'new') {
      await updateCapital({ id: isEditing, payload: formData });
    } else {
      await createCapital(formData);
    }
    handleCancel();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gerenciar Capitais</h1>
        <button
          onClick={() => {
            setIsEditing('new');
            setFormData({ name: '', description: '', icon: '' });
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Novo Capital
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 mb-6">
          <h2 className="text-lg font-bold mb-4">{isEditing === 'new' ? 'Novo Capital' : 'Editar Capital'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Nome</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Ícone</label>
              <input
                type="text"
                value={formData.icon}
                onChange={e => setFormData({ ...formData, icon: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Heart"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-1">Descrição</label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 text-stone-600 font-medium hover:bg-stone-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Salvar
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-sm text-stone-500">
                <th className="p-4 font-medium">Nome</th>
                <th className="p-4 font-medium">Descrição</th>
                <th className="p-4 font-medium">Ícone</th>
                <th className="p-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {capitals.map((cap) => (
                <tr key={cap.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-medium text-stone-800">{cap.name}</td>
                  <td className="p-4 text-stone-600 max-w-md truncate">{cap.description || '-'}</td>
                  <td className="p-4 text-stone-600">{(cap as any).icon || '-'}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(cap)}
                        className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir o capital ${cap.name}?`)) {
                            deleteCapital(cap.id);
                          }
                        }}
                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {capitals.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-stone-500">
                    Nenhum capital encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
