/**
 * Constantes e configurações do dashboard
 * Princípio: Single Responsibility - Centraliza constantes
 */

export const TOAST_MESSAGES = {
  CLIENT_CREATED: "Tutor cadastrado com sucesso!",
  CLIENT_UPDATED: "Tutor atualizado com sucesso!",
  CLIENT_DELETED: "Tutor removido com sucesso!",
} as const;

export const TOAST_DURATION = 3000;

export const EMPTY_STATE_CONFIG = {
  icon: "📋",
  title: "Nenhum cliente cadastrado",
  description: "Comece adicionando seu primeiro cliente ao sistema",
  actionLabel: "+ Adicionar Primeiro Cliente",
} as const;

export const STATS_CONFIG = [
  {
    key: "clients",
    label: "Total de Clientes",
    color: "teal.600",
  },
  {
    key: "pets",
    label: "Total de Pets",
    color: "blue.600",
  },
] as const;
