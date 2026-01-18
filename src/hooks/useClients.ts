import { useState, useCallback } from "react";
import { Client } from "@/types";
import api from "@/services/api";

interface UseClientsReturn {
  clients: Client[];
  isLoading: boolean;
  error: Error | null;
  loadClients: () => Promise<void>;
  refreshClients: () => Promise<void>;
}

/**
 * Hook customizado para gerenciar o estado e operações dos clientes
 * Princípio: Single Responsibility - Gerencia apenas a lógica de dados dos clientes
 */
export function useClients(): UseClientsReturn {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadClients = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.get("/client");

      const clientsData = response.data.data || [];
      setClients(clientsData);
    } catch (err) {
      const error =
        err instanceof Error ? err : new Error("Erro ao carregar clientes");
      setError(error);
      setClients([]);
      console.error("[useClients] Erro ao carregar clientes:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshClients = useCallback(async () => {
    await loadClients();
  }, [loadClients]);

  return {
    clients,
    isLoading,
    error,
    loadClients,
    refreshClients,
  };
}
