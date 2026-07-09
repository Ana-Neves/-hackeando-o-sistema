import { Target, Users, BookOpen, Palette, Heart, Activity } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export function AdminDashboard() {
  const { globalOpportunities, globalCulture, globalEmotional, globalRoleModels } = useAppContext();

  const stats = [
    { name: 'Total de Oportunidades', value: globalOpportunities.length, icon: Target, color: 'text-amber-600', bg: 'bg-amber-100' },
    { name: 'Estudantes Ativos', value: '1,234', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Recursos Culturais', value: globalCulture.length, icon: Palette, color: 'text-purple-600', bg: 'bg-purple-100' },
    { name: 'Apoio Emocional', value: globalEmotional.length, icon: Heart, color: 'text-rose-600', bg: 'bg-rose-100' },
    { name: 'Histórias de Referência', value: globalRoleModels.length, icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { name: 'Missões Completadas', value: '8,432', icon: Activity, color: 'text-stone-600', bg: 'bg-stone-100' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Dashboard</h1>
          <p className="text-stone-500 mt-1">Visão geral do ecossistema Hackeando o Sistema.</p>
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-stone-500 text-sm font-medium">{stat.name}</p>
                <p className="text-3xl font-bold text-stone-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm">
          <h3 className="font-bold text-lg text-stone-900 mb-6">Atividade Recente</h3>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <p className="text-stone-600"><span className="font-bold">João Silva</span> completou a missão "Cadastrar no Prouni"</p>
              <span className="text-stone-400 text-sm ml-auto">há 2 min</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <p className="text-stone-600"><span className="font-bold">Maria Fernanda</span> salvou a oportunidade "Bolsa Tech Inclusiva"</p>
              <span className="text-stone-400 text-sm ml-auto">há 15 min</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              <p className="text-stone-600"><span className="font-bold">Lucas Oliveira</span> acessou "Plantão Psicológico Gratuito"</p>
              <span className="text-stone-400 text-sm ml-auto">há 1 hora</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm">
          <h3 className="font-bold text-lg text-stone-900 mb-6">Distribuição de Capitais</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Capital Econômico</span>
                <span className="text-stone-500">45%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full" style={{width: '45%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Capital Cultural</span>
                <span className="text-stone-500">32%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2"><div className="bg-purple-500 h-2 rounded-full" style={{width: '32%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Capital Social</span>
                <span className="text-stone-500">68%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{width: '68%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Capital Simbólico</span>
                <span className="text-stone-500">21%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2"><div className="bg-amber-500 h-2 rounded-full" style={{width: '21%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Capital Emocional</span>
                <span className="text-stone-500">54%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2"><div className="bg-rose-500 h-2 rounded-full" style={{width: '54%'}}></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
