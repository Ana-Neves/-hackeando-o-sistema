import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, LogOut, Shield, Key, Trash } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useProfile } from '../hooks/useProfile';

const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export function Settings() {
  const navigate = useNavigate();
  const { logout } = useAppContext();
  const { data: user } = useProfile();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [education, setEducation] = useState('');
  const [avatar, setAvatar] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setAge(user.profile?.age?.toString() || '');
      setCity(user.profile?.city || '');
      setState(user.profile?.state || '');
      setEducation(user.profile?.educationLevel || '');
      setAvatar(user.avatarUrl || '👩🏽‍🦱');
    }
  }, [user]);

  const handleImageUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatar(url);
    }
  };

  const handleSave = () => {
    // API update not yet implemented
    navigate(-1);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDeleteAccount = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-8 space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-stone-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-stone-600" />
          </button>
          <h1 className="text-2xl font-bold text-stone-900">Configurações do Perfil</h1>
        </div>
      </header>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200 shadow-sm space-y-6">
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Avatar</label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-3xl overflow-hidden shrink-0 border border-stone-200">
               {(typeof avatar === 'string' && (avatar.startsWith('http') || avatar.startsWith('blob:'))) ? <img src={avatar} alt="Avatar" className="w-full h-full object-cover" /> : avatar || '👩🏽‍🦱'}
            </div>
            <label className="cursor-pointer bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 px-4 py-2.5 rounded-xl font-bold transition-colors inline-block text-sm">
              Escolher imagem
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <input type="text" value={avatar} onChange={e => setAvatar(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ou digite um emoji..." />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Nome</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Idade</label>
            <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Escolaridade</label>
            <select value={education} onChange={e => setEducation(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
              <option value="">Selecione...</option>
              {['Ensino Fundamental', 'Ensino Médio', 'Faculdade', 'Curso técnico', 'Já concluí', 'Outro'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Estado</label>
            <select value={state} onChange={e => setState(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
              <option value="">Selecione...</option>
              {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Cidade</label>
            <input type="text" value={city} onChange={e => setCity(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
          </div>
        </div>

        <div className="pt-6 border-t border-stone-100 flex justify-end gap-3">
          <button onClick={handleSave} className="bg-stone-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-stone-800 transition-colors flex items-center gap-2">
            <Save className="w-4 h-4" /> Salvar Alterações
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <Shield className="w-6 h-6 text-stone-700" />
          <h2 className="text-xl font-bold text-stone-900">Segurança da Conta</h2>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Endereço de E-mail</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
        </div>

        <div className="pt-2">
          <button className="bg-stone-100 text-stone-700 px-4 py-2.5 rounded-xl font-bold hover:bg-stone-200 transition-colors flex items-center gap-2">
            <Key className="w-4 h-4" /> Alterar Senha
          </button>
        </div>
      </div>

      <div className="bg-red-50 rounded-3xl p-6 md:p-8 border border-red-100">
        <h3 className="font-bold text-red-900 mb-4">Gerenciar Conta</h3>
        <div className="flex flex-wrap gap-4">
          <button onClick={handleLogout} className="bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 px-6 py-2.5 rounded-xl font-bold transition-colors inline-flex items-center gap-2">
             <LogOut className="w-4 h-4" /> Sair da conta
          </button>
          <button onClick={() => setShowDeleteModal(true)} className="bg-white border border-red-200 text-red-600 hover:bg-red-50 px-6 py-2.5 rounded-xl font-bold transition-colors inline-flex items-center gap-2">
             <Trash className="w-4 h-4" /> Excluir conta
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full">
            <h3 className="text-xl font-bold text-stone-900 mb-2">Excluir conta permanentemente?</h3>
            <p className="text-stone-600 mb-6">
              Esta ação não pode ser desfeita. Todos os seus dados, missões salvas e progresso serão perdidos para sempre.
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleDeleteAccount}
                className="px-4 py-2 bg-red-600 text-white font-bold hover:bg-red-700 rounded-xl transition-colors"
              >
                Sim, excluir conta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
