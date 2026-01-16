
import React, { useState } from 'react';
import { Database, Key, Send } from 'lucide-react';
import { SupabaseConfig } from '../types';

interface ConfigFormProps {
  onSave: (config: SupabaseConfig) => void;
  initialConfig?: SupabaseConfig;
}

const ConfigForm: React.FC<ConfigFormProps> = ({ onSave, initialConfig }) => {
  const [url, setUrl] = useState(initialConfig?.url || '');
  const [key, setKey] = useState(initialConfig?.key || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url && key) {
      onSave({ url, key });
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-600 p-4 rounded-2xl mb-4 shadow-lg shadow-indigo-200">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Configuration Supabase</h1>
          <p className="text-gray-500 text-center mt-2">Connectez votre base de données pour commencer à gérer vos finances.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Supabase URL</label>
            <div className="relative">
              <Database className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://xyz.supabase.co"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">API Key (Anon Key)</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="votre-anon-key-supabase"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
          >
            <Send className="w-5 h-5" />
            Enregistrer & Se connecter
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-400 leading-relaxed">
          <p className="font-semibold text-gray-500 mb-2 underline uppercase">Structure requise de la table :</p>
          <code>Table: transactions</code><br/>
          <code>Columns: id, date (date), description (text), montant (decimal), type (enum: 'revenu', 'depense')</code>
        </div>
      </div>
    </div>
  );
};

export default ConfigForm;
