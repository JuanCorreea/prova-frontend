// app/dashboard/page.tsx
'use client';

import React, { useState } from 'react';
import { FiUsers, FiActivity, FiAlertTriangle, FiLogOut } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const mockUsers = [
  { id: 101, nome: 'Ana Silva', status: 'Online', horario: '09:15 AM' },
  { id: 102, nome: 'Bruno Costa', status: 'Online', horario: '08:57 AM' },
  { id: 103, nome: 'Carlos Ferreira', status: 'Ausente', horario: 'Ontem' },
  { id: 104, nome: 'Diana Rocha', status: 'Offline', horario: '11/12' },
  { id: 105, nome: 'Eduardo Lima', status: 'Offline', horario: '10/12' },
];

const chartData = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  datasets: [
    { label: 'Abertos ', data: [12, 19, 3, 5, 2, 3], backgroundColor: 'rgba(107, 78, 217, 0.8)', borderRadius: 4 },
    { label: 'Solucionados', data: [2, 3, 20, 5, 1, 4], backgroundColor: 'rgba(255, 99, 132, 0.8)', borderRadius: 4 },
  ],
};

const chartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top' as const, labels: { color: 'white' } },
    title: { display: false }
  },
  scales: {
    x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
    y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
  }
};

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, bgColor }) => (
  <div className="p-4 rounded-xl shadow-lg text-white" style={{ backgroundColor: bgColor }}>
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-sm opacity-70">{title}</h3>
      {Icon && <Icon className="text-xl opacity-60 ml-2" />}
    </div>
    <p className="text-3xl font-extrabold" style={{ color: '#E0E0FF' }}>{value}</p>
  </div>
);

const DashboardPage = () => {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => setShowLogoutModal(true);
  const confirmLogout = () => router.push('/login');

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#1A1820' }}>
      <aside className="w-64 p-4 text-white flex flex-col justify-between" style={{ backgroundColor: '#201E2E' }}>
        <div>
          <div className="text-2xl font-bold mb-8" style={{ color: '#E0E0FF' }}>Meu Painel</div>
          <nav>
            <ul className="space-y-2">
              <li>
                <a
                  href="/dashboard"
                  className="flex items-center p-3 rounded-lg font-semibold transition duration-200"
                  style={{ backgroundColor: '#6b4ed9', color: 'white' }}
                >
                  Dashboard
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mb-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center p-3 rounded-lg font-semibold transition duration-200 text-red-400 hover:bg-red-900 hover:bg-opacity-30"
          >
            <FiLogOut className="text-xl mr-3" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10 text-white">
          <h1 className="text-3xl font-bold">Visão Geral</h1>
          <p className="text-sm opacity-80">Olá, Administrador!</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total de Usuários" value="156 cadastrados" icon={FiUsers} bgColor="#272635"/>
          <StatCard title="Serviços Ativos" value="23 em execução" icon={FiActivity} bgColor="#272635"/>
          <StatCard title="Alertas" value="4 pendentes" icon={FiAlertTriangle} bgColor="#272635"/>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg mb-8 text-white flex flex-col h-96" style={{ backgroundColor: '#272635' }}>
          <h2 className="text-xl font-semibold text-center mb-4">Performance de Chamados</h2>
          <div className="flex-1"><Bar data={chartData} options={chartOptions} /></div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg mb-8" style={{ backgroundColor: '#272635' }}>
          <h2 className="text-xl font-semibold mb-4 text-white">Usuários Recentes</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2 px-4 text-sm font-medium opacity-70">ID User</th>
                  <th className="py-2 px-4 text-sm font-medium opacity-70">Nome</th>
                  <th className="py-2 px-4 text-sm font-medium opacity-70">Status</th>
                  <th className="py-2 px-4 text-sm font-medium opacity-70">Horário</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800 transition duration-150">
                    <td className="py-3 px-4 text-sm font-light">{user.id}</td>
                    <td className="py-3 px-4 font-medium">{user.nome}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                        user.status === 'Online' ? 'bg-green-600 bg-opacity-30 text-green-300' :
                        user.status === 'Ausente' ? 'bg-yellow-600 bg-opacity-30 text-yellow-300' :
                        'bg-red-600 bg-opacity-30 text-red-300'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm font-light opacity-80">{user.horario}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="p-8 rounded-xl shadow-2xl text-white w-full max-w-sm" style={{ backgroundColor: '#272635', border: '1px solid #6b4ed9' }}>
            <h3 className="text-xl font-semibold mb-4 text-center">Realmente deseja sair?</h3>
            <p className="text-sm opacity-70 mb-6 text-center">Você será redirecionado para a tela de login.</p>
            <div className="flex justify-around space-x-4">
              <button onClick={confirmLogout} className="flex-1 py-2 rounded-lg text-white font-semibold transition hover:opacity-90" style={{ backgroundColor: '#6b4ed9' }}>Sim</button>
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 font-semibold transition">Não</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;