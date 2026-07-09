import { useState, useEffect } from 'react';
import { Save, LogOut, CheckCircle2, Lock, Mail, Globe, Layout, Calendar, Bell, User, Camera, Eye, EyeOff, ShieldCheck, MonitorSmartphone, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AdminSettings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('platform');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // Mock states for settings
  const [platform, setPlatform] = useState({
    name: 'Hackeando o Sistema',
    contactEmail: 'contato@hackeandoosistema.org',
    instagram: '@hackeandoosistema',
    tiktok: '@hackeandoosistema'
  });

  const [home, setHome] = useState({
    heroTitle: 'O sistema foi feito para você não chegar lá. Vamos hackeá-lo.',
    heroSubtitle: 'Metodologia dos 5 Capitais para jovens de escolas públicas conquistarem seus espaços.',
    ctaText: 'Entrar na Plataforma'
  });

  const [notifications, setNotifications] = useState({
    deadlineReminders: true,
    weeklyDigest: false,
    welcomeEmails: true,
    missionReminders: true
  });

  const [workshop, setWorkshop] = useState([
    { id: 1, day: 'Dia 1', title: 'Entendendo o Jogo', description: 'O que são os 5 capitais e como eles afetam a sua trajetória.', objective: 'Reconhecimento do cenário e autodiagnóstico.' },
    { id: 2, day: 'Dia 2', title: 'Capital Cultural & Simbólico', description: 'Construindo repertório e validando seus conhecimentos para o mercado/universidade.', objective: 'Mapeamento de oportunidades de certificação.' },
    { id: 3, day: 'Dia 3', title: 'O Código da Burocracia', description: 'Como navegar editais, cotas, Prouni, Sisu e processos seletivos.', objective: 'Desmistificar o juridiquês institucional.' },
    { id: 4, day: 'Dia 4', title: 'Capital Social & Econômico', description: 'Construindo pontes e encontrando formas de sustentação.', objective: 'Networking e mapa de bolsas/auxílios.' },
    { id: 5, day: 'Dia 5', title: 'O Mapa do Tesouro', description: 'Juntando as peças e desenhando o seu próprio plano de ação.', objective: 'Plano estratégico de 1 ano.' }
  ]);

  const [account, setAccount] = useState({
    name: 'Administrador Principal',
    email: 'admin@hackeandoosistema.org',
    avatar: ''
  });
  
  const [emailError, setEmailError] = useState('');

  // Password Modal
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
  const [showPassword, setShowPassword] = useState({ current: false, new: false, confirm: false });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // Logout Modal
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Mark form as dirty when any field changes
  const handleDirtyChange = (setter: any, value: any) => {
    setter(value);
    setIsDirty(true);
  };

  const handleTabChange = (tabId: string) => {
    if (isDirty) {
      if (!window.confirm('Você tem alterações não salvas. Deseja sair sem salvar?')) {
        return;
      }
    }
    setActiveTab(tabId);
    setIsDirty(false); // Ignore unsaved changes for the demo if they switch tabs
  };

  // Block navigation if dirty
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSave = (e: any) => {
    e.preventDefault();
    if (activeTab === 'account') {
      if (!validateEmail(account.email)) {
        setEmailError('Email inválido.');
        return;
      }
      setEmailError('');
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setIsDirty(false);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const calculatePasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const handlePasswordSubmit = (e: any) => {
    e.preventDefault();
    setPasswordError('');
    
    if (passwordData.current !== 'senha123') { // Mock current password check
       setPasswordError('A senha atual está incorreta. (dica: senha123)');
       return;
    }
    if (passwordData.new !== passwordData.confirm) {
      setPasswordError('As senhas novas não coincidem.');
      return;
    }
    if (calculatePasswordStrength(passwordData.new) < 3) {
      setPasswordError('A nova senha não é forte o suficiente.');
      return;
    }

    setPasswordSuccess(true);
    setTimeout(() => {
      setIsPasswordModalOpen(false);
      setPasswordSuccess(false);
      setPasswordData({ current: '', new: '', confirm: '' });
    }, 2000);
  };

  const handleAvatarUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleDirtyChange(setAccount, { ...account, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const sessions = [
    { id: 1, device: 'MacBook Pro - Chrome', location: 'São Paulo, SP', time: 'Sessão Atual', current: true },
    { id: 2, device: 'iPhone 13 - Safari', location: 'São Paulo, SP', time: 'Ontem, 14:30', current: false }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 pb-24">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Configurações</h1>
          <p className="text-stone-500 mt-1">Gerencie as configurações globais da plataforma e da sua conta.</p>
        </div>
        {showSuccess && (
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 animate-pulse">
            <CheckCircle2 className="w-4 h-4" /> Alterações salvas com sucesso
          </div>
        )}
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0 space-y-1">
          {[
            { id: 'platform', icon: Globe, label: 'Plataforma' },
            { id: 'home', icon: Layout, label: 'Página Inicial' },
            { id: 'workshop', icon: Calendar, label: 'Jornada (Workshop)' },
            { id: 'notifications', icon: Bell, label: 'Notificações' },
            { id: 'account', icon: User, label: 'Sua Conta Admin' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === tab.id 
                  ? 'bg-amber-100 text-amber-900' 
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-amber-700' : 'text-stone-400'}`} />
              {tab.label}
            </button>
          ))}
        </aside>

        <div className="flex-1">
          <form onSubmit={handleSave} className="bg-white rounded-3xl border border-stone-200 shadow-sm p-8">
            
            {activeTab === 'platform' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-6">Configurações Gerais da Plataforma</h2>
                
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Nome da Plataforma</label>
                  <input type="text" value={platform.name} onChange={e => handleDirtyChange(setPlatform, {...platform, name: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Email de Contato Público</label>
                  <input type="email" value={platform.contactEmail} onChange={e => handleDirtyChange(setPlatform, {...platform, contactEmail: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Instagram (URL ou @)</label>
                    <input type="text" value={platform.instagram} onChange={e => handleDirtyChange(setPlatform, {...platform, instagram: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">TikTok (URL ou @)</label>
                    <input type="text" value={platform.tiktok} onChange={e => handleDirtyChange(setPlatform, {...platform, tiktok: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'home' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-6">Página Inicial (Landing Page)</h2>
                
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Título Principal (Hero)</label>
                  <input type="text" value={home.heroTitle} onChange={e => handleDirtyChange(setHome, {...home, heroTitle: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Subtítulo (Hero)</label>
                  <textarea value={home.heroSubtitle} onChange={e => handleDirtyChange(setHome, {...home, heroSubtitle: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" rows={3}></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Texto do Botão Principal (CTA)</label>
                  <input type="text" value={home.ctaText} onChange={e => handleDirtyChange(setHome, {...home, ctaText: e.target.value})} className="w-full max-w-sm bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                </div>
              </div>
            )}

            {activeTab === 'workshop' && (
              <div className="space-y-8">
                <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-6">Estrutura do Workshop (5 Dias)</h2>
                
                <div className="space-y-6">
                  {workshop.map((day, index) => (
                    <div key={day.id} className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
                      <h3 className="font-bold text-lg text-amber-700 mb-4">{day.day}</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Título do Módulo</label>
                          <input type="text" value={day.title} onChange={e => {
                            const newW = [...workshop];
                            newW[index].title = e.target.value;
                            handleDirtyChange(setWorkshop, newW);
                          }} className="w-full bg-white border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Descrição Curta</label>
                          <textarea value={day.description} onChange={e => {
                            const newW = [...workshop];
                            newW[index].description = e.target.value;
                            handleDirtyChange(setWorkshop, newW);
                          }} className="w-full bg-white border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" rows={2}></textarea>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Objetivo de Aprendizagem</label>
                          <input type="text" value={day.objective} onChange={e => {
                            const newW = [...workshop];
                            newW[index].objective = e.target.value;
                            handleDirtyChange(setWorkshop, newW);
                          }} className="w-full bg-white border border-stone-200 rounded-lg py-2 px-3 text-sm focus:ring-amber-500 focus:border-amber-500" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-6">Configurações de Notificações</h2>
                <div className="space-y-4">
                  {[
                    { key: 'welcomeEmails', label: 'Emails de Boas-vindas', desc: 'Enviado automaticamente quando um aluno se cadastra.' },
                    { key: 'deadlineReminders', label: 'Lembretes de Prazos', desc: 'Avisa alunos sobre prazos de oportunidades salvas.' },
                    { key: 'missionReminders', label: 'Lembretes de Missões', desc: 'Notificações sobre missões incompletas.' },
                    { key: 'weeklyDigest', label: 'Resumo Semanal', desc: 'Email semanal com novas oportunidades da plataforma.' }
                  ].map((item) => (
                    <label key={item.key} className="flex items-start gap-4 p-4 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer hover:bg-stone-100 transition-colors">
                      <div className="flex-1">
                        <div className="font-bold text-stone-900">{item.label}</div>
                        <div className="text-sm text-stone-500">{item.desc}</div>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={notifications[item.key as keyof typeof notifications]} onChange={() => handleDirtyChange(setNotifications, {...notifications, [item.key]: !notifications[item.key as keyof typeof notifications]})} />
                        <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-8">
                <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-6">Sua Conta de Administrador</h2>
                
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full bg-stone-100 border-4 border-white shadow flex items-center justify-center overflow-hidden">
                      {account.avatar ? (
                        <img src={account.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-10 h-10 text-stone-400" />
                      )}
                    </div>
                    <label className="absolute inset-0 bg-stone-900/60 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-6 h-6 text-white mb-1" />
                      <span className="text-white text-[10px] font-bold">Alterar</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                    </label>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-stone-900">Foto de Perfil</h3>
                    <p className="text-sm text-stone-500">Recomendado: 256x256px, formato PNG ou JPG.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Nome Completo</label>
                    <input type="text" value={account.name} onChange={e => handleDirtyChange(setAccount, {...account, name: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Email de Acesso</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                      <input type="email" value={account.email} onChange={e => {
                        handleDirtyChange(setAccount, {...account, email: e.target.value});
                        setEmailError('');
                      }} className={`w-full bg-stone-50 border ${emailError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-stone-200 focus:border-amber-500 focus:ring-amber-500'} rounded-xl py-3 pl-10 pr-4`} />
                    </div>
                    {emailError && <p className="text-red-500 text-xs font-bold mt-2">{emailError}</p>}
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-stone-900">Senha</h4>
                      <p className="text-sm text-stone-500 mt-1">Sua senha deve ter no mínimo 8 caracteres e incluir letras e números.</p>
                    </div>
                    <button type="button" onClick={() => setIsPasswordModalOpen(true)} className="px-4 py-2 border border-stone-200 bg-white hover:bg-stone-50 rounded-lg font-bold text-sm text-stone-700 flex items-center gap-2 transition-colors">
                      <Lock className="w-4 h-4" /> Alterar Senha
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-100">
                  <h4 className="font-bold text-stone-900 mb-4">Sessões Ativas</h4>
                  <div className="space-y-3">
                    {sessions.map(session => (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-200">
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg ${session.current ? 'bg-amber-100 text-amber-600' : 'bg-stone-200 text-stone-500'}`}>
                            <MonitorSmartphone className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-stone-900 text-sm">
                              {session.device} {session.current && <span className="ml-2 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] uppercase">Atual</span>}
                            </p>
                            <p className="text-stone-500 text-xs mt-0.5">{session.location} • {session.time}</p>
                          </div>
                        </div>
                        {!session.current && (
                          <button type="button" className="text-sm font-bold text-red-600 hover:text-red-700">
                            Encerrar
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-stone-100 flex justify-end">
                  <button 
                    type="button"
                    onClick={() => setIsLogoutModalOpen(true)}
                    className="flex items-center gap-2 text-red-600 font-bold hover:bg-red-50 px-6 py-3 rounded-xl transition-colors border border-red-200"
                  >
                    <LogOut className="w-5 h-5" />
                    Encerrar Sessão
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-stone-100 flex justify-between items-center">
              <div>
                {isDirty && <p className="text-amber-600 text-sm font-bold animate-pulse">Você possui alterações não salvas.</p>}
              </div>
              <button 
                type="submit" 
                disabled={isSaving}
                className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-8 py-3 rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {isSaving ? 'Salvando...' : (
                  <>
                    <Save className="w-5 h-5" />
                    Salvar Alterações
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Password Change Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-xl overflow-hidden">
            {passwordSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">Senha Alterada!</h3>
                <p className="text-stone-500">Sua senha foi atualizada com sucesso.</p>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                  <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-amber-500" /> Alterar Senha
                  </h2>
                  <button onClick={() => setIsPasswordModalOpen(false)} className="p-2 hover:bg-stone-200 rounded-full transition-colors text-stone-500">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handlePasswordSubmit} className="p-6 space-y-5">
                  
                  {passwordError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm font-medium border border-red-100">
                      {passwordError}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Senha Atual</label>
                    <div className="relative">
                      <input 
                        type={showPassword.current ? 'text' : 'password'} 
                        required
                        value={passwordData.current} 
                        onChange={e => setPasswordData({...passwordData, current: e.target.value})} 
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-4 pr-10 focus:ring-amber-500 focus:border-amber-500" 
                      />
                      <button type="button" onClick={() => setShowPassword({...showPassword, current: !showPassword.current})} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                        {showPassword.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-100">
                    <label className="block text-sm font-bold text-stone-700 mb-2">Nova Senha</label>
                    <div className="relative mb-2">
                      <input 
                        type={showPassword.new ? 'text' : 'password'} 
                        required
                        value={passwordData.new} 
                        onChange={e => setPasswordData({...passwordData, new: e.target.value})} 
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-4 pr-10 focus:ring-amber-500 focus:border-amber-500" 
                      />
                      <button type="button" onClick={() => setShowPassword({...showPassword, new: !showPassword.new})} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                        {showPassword.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Strength Indicator */}
                    {passwordData.new && (
                      <div className="mb-4">
                        <div className="flex gap-1 h-1.5 mb-2">
                          {[1, 2, 3, 4].map(idx => {
                            const strength = calculatePasswordStrength(passwordData.new);
                            let color = 'bg-stone-200';
                            if (strength >= idx) {
                              if (strength <= 2) color = 'bg-red-400';
                              else if (strength === 3) color = 'bg-amber-400';
                              else color = 'bg-emerald-400';
                            }
                            return <div key={idx} className={`flex-1 rounded-full ${color}`}></div>;
                          })}
                        </div>
                        <ul className="text-xs space-y-1 text-stone-500">
                          <li className={`flex items-center gap-1 ${passwordData.new.length >= 8 ? 'text-emerald-600 font-bold' : ''}`}>
                            <CheckCircle2 className="w-3 h-3" /> Mínimo de 8 caracteres
                          </li>
                          <li className={`flex items-center gap-1 ${/[A-Z]/.test(passwordData.new) ? 'text-emerald-600 font-bold' : ''}`}>
                            <CheckCircle2 className="w-3 h-3" /> Uma letra maiúscula
                          </li>
                          <li className={`flex items-center gap-1 ${/[0-9]/.test(passwordData.new) ? 'text-emerald-600 font-bold' : ''}`}>
                            <CheckCircle2 className="w-3 h-3" /> Um número
                          </li>
                          <li className={`flex items-center gap-1 ${/[^A-Za-z0-9]/.test(passwordData.new) ? 'text-emerald-600 font-bold' : ''}`}>
                            <CheckCircle2 className="w-3 h-3" /> Um caractere especial
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Confirmar Nova Senha</label>
                    <div className="relative">
                      <input 
                        type={showPassword.confirm ? 'text' : 'password'} 
                        required
                        value={passwordData.confirm} 
                        onChange={e => setPasswordData({...passwordData, confirm: e.target.value})} 
                        className={`w-full bg-stone-50 border rounded-xl py-3 pl-4 pr-10 focus:ring-amber-500 focus:border-amber-500 ${
                          passwordData.confirm && passwordData.confirm !== passwordData.new ? 'border-red-300 bg-red-50' : 'border-stone-200'
                        }`} 
                      />
                      <button type="button" onClick={() => setShowPassword({...showPassword, confirm: !showPassword.confirm})} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                        {showPassword.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={() => setIsPasswordModalOpen(false)} className="px-5 py-2.5 font-bold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
                      Cancelar
                    </button>
                    <button type="submit" className="px-5 py-2.5 font-bold bg-stone-900 hover:bg-stone-800 text-white rounded-xl transition-colors">
                      Atualizar Senha
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-xl p-6 text-center">
             <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <LogOut className="w-8 h-8" />
             </div>
             <h3 className="text-xl font-bold text-stone-900 mb-2">Encerrar Sessão?</h3>
             <p className="text-stone-500 mb-6">Tem certeza que deseja sair do painel administrativo?</p>
             <div className="flex gap-3 justify-center">
               <button onClick={() => setIsLogoutModalOpen(false)} className="px-6 py-3 font-bold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors flex-1">
                 Cancelar
               </button>
               <button onClick={() => navigate('/admin/login')} className="px-6 py-3 font-bold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors flex-1">
                 Sim, Sair
               </button>
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
