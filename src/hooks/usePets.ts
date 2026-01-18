import { useState, useCallback } from "react";
import { Pet } from "@/types";
import {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  CreatePetData,
  UpdatePetData,
  PetListResponse,
} from "@/services/pet.service";

/**
 * Hook para gerenciar pets
 * Centraliza a lógica de estado e operações CRUD de pets
 */
export function usePets(ownerId?: string) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carregar lista de pets
   */
  const loadPets = useCallback(
    async (params?: {
      page?: number;
      limit?: number;
      search?: string;
      sort?: string;
      species?: string;
    }) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getPets({
          ...params,
          owner: ownerId,
        });
        setPets(response.data);
        return response;
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.message || "Erro ao carregar pets";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ownerId]
  );

  /**
   * Buscar pet por ID
   */
  const fetchPetById = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const pet = await getPetById(id);
      return pet;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || "Erro ao buscar pet";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Criar novo pet
   */
  const addPet = useCallback(async (data: CreatePetData) => {
    setIsLoading(true);
    setError(null);
    try {
      const newPet = await createPet(data);
      setPets((prev) => [newPet, ...prev]);
      return newPet;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || "Erro ao criar pet";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Atualizar pet
   */
  const editPet = useCallback(async (id: string, data: UpdatePetData) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedPet = await updatePet(id, data);
      setPets((prev) => prev.map((pet) => (pet._id === id ? updatedPet : pet)));
      return updatedPet;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Erro ao atualizar pet";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Remover pet
   */
  const removePet = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deletePet(id);
      setPets((prev) => prev.filter((pet) => pet._id !== id));
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || "Erro ao deletar pet";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Recarregar lista de pets
   */
  const refreshPets = useCallback(() => {
    return loadPets();
  }, [loadPets]);

  return {
    pets,
    isLoading,
    error,
    loadPets,
    fetchPetById,
    addPet,
    editPet,
    removePet,
    refreshPets,
  };
}
