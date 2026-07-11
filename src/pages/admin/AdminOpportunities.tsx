import React, { useState } from 'react';
import { useOpportunities } from '../../hooks/useOpportunities';
import { useAdminEntity } from '../../hooks/useAdmin';
import { Trash2, Edit, Plus, ExternalLink } from 'lucide-react';
import { Opportunity } from '../../types/opportunity.types';

export function AdminOpportunities() {
  const { data: response, isLoading, isError } = useOpportunities();
  const { createEntity, updateEntity, deleteEntity } = useAdminEntity<Opportunity>('opportunities', 'opportunities');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  const initialForm = { title: '', provider: '', category: 'COURSE', description: '', isRemote: false };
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
          Erro ao carregar oportunidades.
        </div>
      </div>
    );
  }

  const opportunities = response?.data || [];

  const handleEdit = (opp: Opportunity) => {
    setIsEditing(opp.id);
    setFormData({
      title: opp.title,
      provider: opp.provider,
      category: opp.category,
      description: opp.description,
      isRemote: opp.isRemote,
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
        <h1 className="text-2xl font-bold">Gerenciar Oportunidades</h1>
        <button
          onClick={() => {
            setIsEditing('new');
            setFormData(initialForm);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Nova Oportunidade
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 mb-6">
          <h2 className="text-lg font-bold mb-4">{isEditing === 'new' ? 'Nova Oportunidade' : 'Editar Oportunidade'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Título</label>
              <input
                type="text"
                required
                placeholder="Ex: Bolsa de Estudos Santander"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Provedor</label>
              <input
                type="text"
                required
                placeholder="Ex: Santander Universidades"
                value={formData.provider}
                onChange={e => setFormData({ ...formData, provider: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Categoria</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full border-stone-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="COURSE">Curso</option>
                <option value="SCHOLARSHIP">Bolsa de Estudos</option>
                <option value="INTERNSHIP">Estágio</option>
                <option value="EVENT">Evento</option>
              </select>
            </div>
            <div className="flex items-center mt-6">
              <input
                type="checkbox"
                id="isRemote"
                checked={formData.isRemote}
                onChange={e => setFormData({ ...formData, isRemote: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-stone-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="isRemote" className="ml-2 text-sm text-stone-700">Remoto?</label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-1">Descrição Curta</label>
              <textarea
                required
                placeholder="Breve descrição sobre a oportunidade..."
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
                <th className="p-4 font-medium">Provedor</th>
                <th className="p-4 font-medium">Categoria</th>
                <th className="p-4 font-medium">Local</th>
                <th className="p-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {opportunities.map((opp) => (
                <tr key={opp.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-medium text-stone-800">{opp.title}</td>
                  <td className="p-4 text-stone-600">{opp.provider}</td>
                  <td className="p-4 text-stone-600">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {opp.category}
                    </span>
                  </td>
                  <td className="p-4 text-stone-600">
                    {opp.isRemote ? 'Remoto' : (opp.city ? `${opp.city}, ${opp.state}` : 'N/A')}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(opp)}
                        className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir a oportunidade ${opp.title}?`)) {
                            deleteEntity(opp.id);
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
              {opportunities.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-stone-500">
                    Nenhuma oportunidade encontrada.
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
