import React from 'react';
import { useAdminDashboardStats } from '../../hooks/useAdmin';

export function AdminDashboard() {
  const { data: stats, isLoading, isError } = useAdminDashboardStats();

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erro ao carregar estatísticas do painel.
        </div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total de Usuários', value: stats.totalUsers },
    { title: 'Usuários Ativos', value: stats.activeUsers },
    { title: 'Administradores', value: stats.adminUsers },
    { title: 'Oportunidades', value: stats.totalOpportunities },
    { title: 'Missões', value: stats.totalMissions },
    { title: 'Recursos', value: stats.totalResources },
    { title: 'Guias (Burocracias)', value: stats.totalGuides },
    { title: 'Referências (Role Models)', value: stats.totalRoleModels },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard Administrativo</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <h3 className="text-sm font-medium text-stone-500 mb-2">{stat.title}</h3>
            <p className="text-3xl font-bold text-stone-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
