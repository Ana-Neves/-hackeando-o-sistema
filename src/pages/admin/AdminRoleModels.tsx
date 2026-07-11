import React, { useState } from 'react';
import { useAdminEntity, useAdminQuery } from '../../hooks/useAdmin';
import { Trash2, Edit, Plus } from 'lucide-react';
import { RoleModel } from '../../types/roleModel.types';

export function AdminRoleModels() {
  const { data: roleModels, isLoading, isError } = useAdminQuery<RoleModel>('role-models', 'adminRoleModels');
  const { createEntity, updateEntity, deleteEntity } = useAdminEntity<RoleModel>('role-models', 'adminRoleModels');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  const initialForm = { name: '', trajectory: '', quote: '', story: '', featured: false };
  const [formData, setFormData] = useState<any>(initialForm);

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erro ao carregar referências.
        </div>
      </div>
    );
  }

  const handleEdit = (rm: RoleModel) => {
    setIsEditing(rm.id);
    setFormData({
      name: rm.name,
      trajectory: rm.trajectory,
      quote: rm.quote,
      story: rm.story,
      featured: rm.featured,
    });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setFormData(initialForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && isEditing !== 'new') {
      await updateEntity({ id: isEditing, payload: formData });
    } else {
      await createEntity(formData);
    }
    handleCancel();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gerenciar Role Models (Referências)</h1>
        <button
          onClick={() => {
            setIsEditing('new');
            setFormData(initialForm);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Nova Referência
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 mb-6">
          <h2 className="text-lg font-bold mb-4">{isEditing === 'new' ? 'Nova Referência' : 'Editar Referência'}</h2>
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
              <label className="block text-sm font-medium text-stone-700 mb-1">Trajetória Curta</label>
              <input
                type="text"
                required
                value={formData.trajectory}
                onChange={e => setFormData({ ...formData, trajectory: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Do interior à liderança técnica..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-1">Citação (Quote)</label>
              <input
                type="text"
                required
                value={formData.quote}
                onChange={e => setFormData({ ...formData, quote: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-1">História Completa</label>
              <textarea
                required
                value={formData.story}
                onChange={e => setFormData({ ...formData, story: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                rows={4}
              />
            </div>
            <div className="flex items-center mt-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-stone-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-stone-700">Destaque?</span>
              </label>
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
                <th className="p-4 font-medium">Trajetória</th>
                <th className="p-4 font-medium">Destaque</th>
                <th className="p-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(roleModels || []).map((rm) => (
                <tr key={rm.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-medium text-stone-800">{rm.name}</td>
                  <td className="p-4 text-stone-600 max-w-md truncate">{rm.trajectory}</td>
                  <td className="p-4 text-stone-600">
                    {rm.featured ? 'Sim' : 'Não'}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(rm)}
                        className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir ${rm.name}?`)) {
                            deleteEntity(rm.id);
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
              {(!roleModels || roleModels.length === 0) && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-stone-500">
                    Nenhuma referência encontrada.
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
