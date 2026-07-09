import { useState } from 'react';
import { Search, Edit, X, Eye, ShieldAlert, RotateCcw, PowerOff, Filter } from 'lucide-react';
import { USER_DATA } from '../../data/mockData';

export interface UserAdmin {
  id: string;
  name: string;
  email: string;
  state: string;
  city: string;
  education: string;
  goals: string[];
  registrationDate: string;
  lastLogin: string;
  status: 'Ativo' | 'Inativo' | 'Bloqueado';
  level: number;
  points: number;
  streak: number;
}

const initialUsers: UserAdmin[] = [
  {
    id: 'usr-001',
    name: 'Ana Carolina',
    email: 'ana.carolina@example.com',
    state: 'SP',
    city: 'São Paulo',
    education: 'Ensino Médio',
    goals: ['Entrar na Universidade', 'Aprender Inglês'],
    registrationDate: '2023-10-15',
    lastLogin: '2023-10-26T14:30:00Z',
    status: 'Ativo',
    level: 3,
    points: 1250,
    streak: 5
  },
  {
    id: 'usr-002',
    name: 'Pedro Silva',
    email: 'pedro.silva@example.com',
    state: 'RJ',
    city: 'Rio de Janeiro',
    education: 'Ensino Superior',
    goals: ['Conseguir Emprego'],
    registrationDate: '2023-09-01',
    lastLogin: '2023-09-15T09:00:00Z',
    status: 'Inativo',
    level: 1,
    points: 200,
    streak: 0
  },
  {
    id: 'usr-003',
    name: 'João Mendes',
    email: 'joao.mendes@example.com',
    state: 'MG',
    city: 'Belo Horizonte',
    education: 'Ensino Fundamental',
    goals: ['Entrar na Universidade'],
    registrationDate: '2023-10-20',
    lastLogin: '2023-10-26T10:00:00Z',
    status: 'Ativo',
    level: 2,
    points: 800,
    streak: 2
  }
];

export function AdminUsers() {
  const [users, setUsers] = useState<UserAdmin[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [stateFilter, setStateFilter] = useState('Todos');
  const [educationFilter, setEducationFilter] = useState('Todos');
  
  const [viewingUser, setViewingUser] = useState<UserAdmin | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const handleView = (user: UserAdmin) => {
    setViewingUser(user);
    setIsViewModalOpen(true);
  };

  const handleAction = (userId: string, action: string) => {
    if (confirm(`Tem certeza que deseja ${action} para este usuário?`)) {
      if (action === 'desativar conta') {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'Bloqueado' } : u));
      } else if (action === 'reativar conta') {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'Ativo' } : u));
      } else if (action === 'zerar progresso') {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, level: 1, points: 0, streak: 0 } : u));
      }
      setIsViewModalOpen(false);
    }
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Todos' || u.status === statusFilter;
    const matchState = stateFilter === 'Todos' || u.state === stateFilter;
    const matchEducation = educationFilter === 'Todos' || u.education === educationFilter;
    return matchSearch && matchStatus && matchState && matchEducation;
  });

  const uniqueStates = Array.from(new Set(users.map(u => u.state)));
  const uniqueEducation = Array.from(new Set(users.map(u => u.education)));

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-stone-900">Usuários</h1>
        <p className="text-stone-500 mt-1">Gerencie os estudantes cadastrados na plataforma.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex flex-wrap gap-4 bg-stone-50 items-center">
           <div className="relative flex-1 min-w-[250px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text"
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg py-2 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-stone-400" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-stone-300 rounded-lg py-2 px-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="Todos">Status: Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Bloqueado">Bloqueado</option>
            </select>
            
            <select 
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="bg-white border border-stone-300 rounded-lg py-2 px-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="Todos">Estado: Todos</option>
              {uniqueStates.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select 
              value={educationFilter}
              onChange={(e) => setEducationFilter(e.target.value)}
              className="bg-white border border-stone-300 rounded-lg py-2 px-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="Todos">Escolaridade: Todas</option>
              {uniqueEducation.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[1000px]">
            <thead>
              <tr className="border-b border-stone-200 bg-white">
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Usuário</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Localização / Escolaridade</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Progresso</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Status</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500">Último Login</th>
                <th className="px-6 py-4 font-bold text-xs uppercase text-stone-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="border-b border-stone-100 hover:bg-stone-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-stone-900">{user.name}</div>
                    <div className="text-sm text-stone-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="font-medium text-stone-900">{user.city}, {user.state}</div>
                    <div className="text-stone-500">{user.education}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="font-medium text-stone-900">Nível {user.level} • {user.points} XP</div>
                    <div className="text-stone-500">Ofensiva: {user.streak} dias</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`font-medium px-3 py-1 rounded-full border ${
                      user.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      user.status === 'Inativo' ? 'bg-stone-100 text-stone-700 border-stone-200' :
                      'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">
                    {new Date(user.lastLogin).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleView(user)} className="p-2 text-stone-400 hover:text-stone-900 transition-colors bg-white border border-stone-200 rounded-lg shadow-sm" title="Ver Detalhes">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-stone-500">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isViewModalOpen && viewingUser && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-stone-900">Perfil do Estudante</h2>
              <button onClick={() => setIsViewModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              {/* Header Info */}
              <div className="flex gap-6 items-start">
                <div className="w-20 h-20 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-3xl font-bold">
                  {viewingUser.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-stone-900">{viewingUser.name}</h3>
                  <p className="text-stone-500">{viewingUser.email}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="bg-stone-100 text-stone-700 px-3 py-1 rounded-full text-xs font-bold border border-stone-200">
                      ID: {viewingUser.id}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      viewingUser.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      viewingUser.status === 'Inativo' ? 'bg-stone-100 text-stone-700 border-stone-200' :
                      'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {viewingUser.status}
                    </span>
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
                      Nível {viewingUser.level}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">Informações Pessoais</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between"><span className="text-stone-500">Localidade:</span> <span className="font-medium text-stone-900">{viewingUser.city}, {viewingUser.state}</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Escolaridade:</span> <span className="font-medium text-stone-900">{viewingUser.education}</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Data de Cadastro:</span> <span className="font-medium text-stone-900">{new Date(viewingUser.registrationDate).toLocaleDateString('pt-BR')}</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Último Acesso:</span> <span className="font-medium text-stone-900">{new Date(viewingUser.lastLogin).toLocaleString('pt-BR')}</span></li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-stone-200">
                    <span className="text-stone-500 text-sm block mb-2">Objetivos:</span>
                    <div className="flex flex-wrap gap-2">
                      {viewingUser.goals.map(g => <span key={g} className="bg-white border border-stone-200 text-stone-700 text-xs px-2 py-1 rounded-md">{g}</span>)}
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">Estatísticas da Jornada</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between"><span className="text-stone-500">XP Total:</span> <span className="font-medium text-stone-900">{viewingUser.points} XP</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Dias Seguidos:</span> <span className="font-medium text-stone-900">{viewingUser.streak} dias</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Missões Concluídas:</span> <span className="font-medium text-stone-900">4 de 12</span></li>
                    <li className="flex justify-between"><span className="text-stone-500">Oportunidades Salvas:</span> <span className="font-medium text-stone-900">7</span></li>
                  </ul>

                  <div className="mt-4 pt-4 border-t border-stone-200">
                     <span className="text-stone-500 text-sm block mb-2">Progresso nos Capitais:</span>
                     <div className="space-y-2">
                       {['cultural', 'social', 'emocional'].map((cap, idx) => (
                         <div key={cap} className="flex items-center gap-2">
                           <div className="w-20 text-xs uppercase text-stone-400">{cap}</div>
                           <div className="flex-1 bg-stone-200 h-2 rounded-full overflow-hidden">
                             <div className="bg-amber-500 h-full" style={{width: `${(idx + 1) * 20}%`}}></div>
                           </div>
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-6">
                <h4 className="font-bold text-stone-900 mb-4">Ações Administrativas</h4>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => alert('Edição completa não implementada no mockup.')} className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors">
                    <Edit className="w-4 h-4" /> Editar Perfil
                  </button>
                  <button onClick={() => handleAction(viewingUser.id, 'resetar onboarding')} className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors">
                    <RotateCcw className="w-4 h-4" /> Resetar Onboarding
                  </button>
                  <button onClick={() => handleAction(viewingUser.id, 'zerar progresso')} className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors">
                    <ShieldAlert className="w-4 h-4" /> Zerar Progresso (XP)
                  </button>
                  {viewingUser.status !== 'Bloqueado' ? (
                     <button onClick={() => handleAction(viewingUser.id, 'desativar conta')} className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg font-bold text-sm flex items-center gap-2 transition-colors ml-auto">
                        <PowerOff className="w-4 h-4" /> Desativar Conta
                     </button>
                  ) : (
                     <button onClick={() => handleAction(viewingUser.id, 'reativar conta')} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-sm flex items-center gap-2 transition-colors ml-auto">
                        <PowerOff className="w-4 h-4" /> Reativar Conta
                     </button>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
