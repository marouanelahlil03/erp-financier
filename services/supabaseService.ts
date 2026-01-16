
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SupabaseConfig, Transaction } from '../types';

let supabase: SupabaseClient | null = null;

export const initSupabase = (config: SupabaseConfig) => {
  if (!config.url || !config.key) return null;
  supabase = createClient(config.url, config.key);
  return supabase;
};

export const fetchTransactions = async (): Promise<Transaction[]> => {
  if (!supabase) throw new Error("Supabase non configuré");

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    throw error;
  }

  return data as Transaction[];
};

export const addTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>): Promise<Transaction> => {
    if (!supabase) throw new Error("Supabase non configuré");

    const { data, error } = await supabase
        .from('transactions')
        .insert([transaction])
        .select()
        .single();

    if (error) throw error;
    return data as Transaction;
};
