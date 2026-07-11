import React from 'react';
import { useAdminUsers } from '../../hooks/useAdmin';
import { Shield, ShieldOff, UserCheck, UserX, Trash2 } from 'lucide-react';

export function AdminUsers() {
  const { usersQuery, updateUser, deleteUser } = useAdminUsers();

  if (usersQuery.isLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (usersQuery.isError) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erro ao carregar usuários.
        </div>
      </div>
    );
  }

  const users = usersQuery.data || [];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gerenciar Usuários</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-sm text-stone-500">
                <th className="p-4 font-medium">Nome</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Função</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Criado em</th>
                <th className="p-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-medium text-stone-800">{user.name}</td>
                  <td className="p-4 text-stone-600">{user.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-stone-100 text-stone-700'
                    }`}>
                      {user.role === 'ADMIN' ? <Shield size={14} /> : <ShieldOff size={14} />}
                      {user.role === 'ADMIN' ? 'Admin' : 'Estudante'}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {user.isActive ? <UserCheck size={14} /> : <UserX size={14} />}
                      {user.isActive ? 'Ativo' : 'Bloqueado'}
                    </span>
                  </td>
                  <td className="p-4 text-stone-500 text-sm">
                    {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => updateUser({ id: user.id, payload: { role: user.role === 'ADMIN' ? 'STUDENT' : 'ADMIN' } })}
                        className="p-2 text-stone-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title={user.role === 'ADMIN' ? "Remover Admin" : "Tornar Admin"}
                      >
                        <Shield size={18} />
                      </button>
                      <button
                        onClick={() => updateUser({ id: user.id, payload: { isActive: !user.isActive } })}
                        className="p-2 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title={user.isActive ? "Bloquear" : "Desbloquear"}
                      >
                        {user.isActive ? <UserX size={18} /> : <UserCheck size={18} />}
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir o usuário ${user.name}?`)) {
                            deleteUser(user.id);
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
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-500">
                    Nenhum usuário encontrado.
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
