
import React, { useState, useEffect, useCallback } from 'react';
import { 
  BarChart3, 
  Wallet, 
  TrendingDown, 
  TrendingUp, 
  RefreshCcw, 
  Settings, 
  LogOut,
  PlusCircle,
  LayoutDashboard
} from 'lucide-react';
import { SupabaseConfig, Transaction, DashboardStats } from './types';
import { initSupabase, fetchTransactions } from './services/supabaseService';
import { calculateStats } from './utils/formatters';
import ConfigForm from './components/ConfigForm';
import StatCard from './components/StatCard';
import TransactionTable from './components/TransactionTable';

const App: React.FC = () => {
  const [config, setConfig] = useState<SupabaseConfig | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    chiffreAffaires: 0,
    revenusTotaux: 0,
    depensesTotales: 0,
    beneficeNet: 0,
    margeBeneficiaire: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Charger la config du localStorage au démarrage
  useEffect(() => {
    const savedConfig = localStorage.getItem('supabase_config');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      setConfig(parsed);
      initSupabase(parsed);
    }
  }, []);

  const loadData = useCallback(async () => {
    if (!config) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTransactions();
      setTransactions(data);
      setStats(calculateStats(data));
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erreur lors du chargement des données. Vérifiez votre configuration.");
    } finally {
      setLoading(false);
    }
  }, [config]);

  // Charger les données quand la config change
  useEffect(() => {
    if (config) {
      loadData();
    }
  }, [config, loadData]);

  const handleSaveConfig = (newConfig: SupabaseConfig) => {
    localStorage.setItem('supabase_config', JSON.stringify(newConfig));
    setConfig(newConfig);
    initSupabase(newConfig);
  };

  const handleLogout = () => {
    localStorage.removeItem('supabase_config');
    setConfig(null);
    setTransactions([]);
  };

  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center justify-center p-6">
        <ConfigForm onSave={handleSaveConfig} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar Navigation (Desktop) */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col z-20">
        <div className="p-6 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <BarChart3 className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-gray-900">EcoFinance</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-semibold">
            <LayoutDashboard size={20} />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-all">
            <TrendingUp size={20} />
            Transactions
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-all">
            <Settings size={20} />
            Paramètres
          </a>
        </nav>

        <div className="p-4 border-t border-gray-50">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-medium"
          >
            <LogOut size={20} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:ml-64 p-4 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Vue d'ensemble financière</h1>
            <p className="text-gray-500">Gérez vos revenus et dépenses en un clin d'œil.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={loadData}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all font-medium flex-1 sm:flex-none shadow-sm"
            >
              <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Actualiser
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-semibold flex-1 sm:flex-none shadow-lg shadow-indigo-100">
              <PlusCircle className="w-4 h-4" />
              Transaction
            </button>
          </div>
        </header>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-8 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setConfig(null)} className="text-red-900 font-bold hover:underline">Reconfigurer</button>
          </div>
        )}

        {/* Dashboard KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Chiffre d'Affaires" 
            value={stats.chiffreAffaires} 
            icon={BarChart3} 
            colorClass="border-blue-500" 
          />
          <StatCard 
            title="Revenus Totaux" 
            value={stats.revenusTotaux} 
            icon={TrendingUp} 
            colorClass="border-green-500" 
          />
          <StatCard 
            title="Dépenses Totales" 
            value={stats.depensesTotales} 
            icon={TrendingDown} 
            colorClass="border-red-500" 
          />
          <StatCard 
            title="Bénéfice Net" 
            value={stats.beneficeNet} 
            icon={Wallet} 
            colorClass="border-purple-500" 
            secondaryInfo={`Marge: ${stats.margeBeneficiaire.toFixed(1)}%`}
          />
        </div>

        {/* Transactions Table */}
        <div className="grid grid-cols-1 gap-8">
          <TransactionTable transactions={transactions} loading={loading} />
        </div>
      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
        <button className="text-indigo-600 flex flex-col items-center gap-1">
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-bold">Tableau</span>
        </button>
        <button className="text-gray-400 flex flex-col items-center gap-1">
          <TrendingUp size={20} />
          <span className="text-[10px] font-bold">Flux</span>
        </button>
        <div className="-mt-12 bg-indigo-600 p-4 rounded-full shadow-lg shadow-indigo-200 border-4 border-slate-50">
          <PlusCircle className="text-white w-6 h-6" />
        </div>
        <button className="text-gray-400 flex flex-col items-center gap-1">
          <Settings size={20} />
          <span className="text-[10px] font-bold">Reglages</span>
        </button>
        <button onClick={handleLogout} className="text-red-400 flex flex-col items-center gap-1">
          <LogOut size={20} />
          <span className="text-[10px] font-bold">Sortir</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
