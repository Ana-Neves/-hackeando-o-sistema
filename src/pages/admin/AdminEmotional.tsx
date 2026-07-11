import React, { useState } from 'react';
import { useAdminEntity, useAdminQuery } from '../../hooks/useAdmin';
import { Trash2, Edit, Plus } from 'lucide-react';
import { Resource } from '../../types/resource.types';

export function AdminEmotional() {
  const { data: resources, isLoading, isError } = useAdminQuery<Resource>('resources', 'adminResources');
  const { createEntity, updateEntity, deleteEntity } = useAdminEntity<Resource>('resources', 'adminResources');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  const initialForm = { type: 'EMOTIONAL', title: '', category: 'APP', description: '', online: true, featured: false };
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
          Erro ao carregar recursos emocionais.
        </div>
      </div>
    );
  }

  const emotionalResources = (resources || []).filter(r => r.type === 'EMOTIONAL');

  const handleEdit = (resource: Resource) => {
    setIsEditing(resource.id);
    setFormData({
      type: 'EMOTIONAL',
      title: resource.title,
      category: resource.category,
      description: resource.description,
      online: resource.online,
      featured: resource.featured,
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
        <h1 className="text-2xl font-bold">Gerenciar Meu Equilíbrio</h1>
        <button
          onClick={() => {
            setIsEditing('new');
            setFormData(initialForm);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Novo Recurso de Apoio
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 mb-6">
          <h2 className="text-lg font-bold mb-4">{isEditing === 'new' ? 'Novo Recurso' : 'Editar Recurso'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Título</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Categoria</label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Aplicativo, Clínica..."
              />
            </div>
            <div className="flex items-center gap-4 mt-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.online}
                  onChange={e => setFormData({ ...formData, online: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-stone-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-stone-700">Online?</span>
              </label>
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
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-1">Descrição Curta</label>
              <textarea
                required
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                rows={2}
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
                <th className="p-4 font-medium">Título</th>
                <th className="p-4 font-medium">Categoria</th>
                <th className="p-4 font-medium">Local/Formato</th>
                <th className="p-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {emotionalResources.map((resource) => (
                <tr key={resource.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-medium text-stone-800">{resource.title}</td>
                  <td className="p-4 text-stone-600">{resource.category}</td>
                  <td className="p-4 text-stone-600">
                    {resource.online ? 'Online' : (resource.city ? `${resource.city}, ${resource.state}` : 'Presencial')}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(resource)}
                        className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir o recurso ${resource.title}?`)) {
                            deleteEntity(resource.id);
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
              {emotionalResources.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-stone-500">
                    Nenhum recurso encontrado.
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
