
/**
 * Formate un montant en Dirham Marocain (MAD)
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2,
  }).format(amount);
};

/**
 * Formate une date au format français
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

/**
 * Calcule les statistiques à partir des transactions
 */
import { Transaction, DashboardStats } from '../types';

export const calculateStats = (transactions: Transaction[]): DashboardStats => {
  const revenusTotaux = transactions
    .filter((t) => t.type === 'revenu')
    .reduce((sum, t) => sum + Number(t.montant), 0);
    
  const depensesTotales = transactions
    .filter((t) => t.type === 'depense')
    .reduce((sum, t) => sum + Number(t.montant), 0);
    
  const beneficeNet = revenusTotaux - depensesTotales;
  const margeBeneficiaire = revenusTotaux > 0 ? (beneficeNet / revenusTotaux) * 100 : 0;

  return {
    chiffreAffaires: revenusTotaux, // Simplification: CA = Somme des revenus
    revenusTotaux,
    depensesTotales,
    beneficeNet,
    margeBeneficiaire,
  };
};
