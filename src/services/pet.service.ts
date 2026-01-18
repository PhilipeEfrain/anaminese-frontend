import api from "./api";
import { Pet } from "@/types";

export interface CreatePetData {
  name: string;
  species: string;
  breed?: string;
  age?: number;
  owner: string;
}

export interface UpdatePetData {
  name?: string;
  species?: string;
  breed?: string;
  age?: number;
}

export interface PetListResponse {
  data: Pet[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Criar novo pet
 */
export async function createPet(data: CreatePetData): Promise<Pet> {
  const response = await api.post<Pet>("/pet", data);
  return response.data;
}

/**
 * Listar pets com paginação e filtros
 */
export async function getPets(params?: {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  species?: string;
  owner?: string;
}): Promise<PetListResponse> {
  const response = await api.get<PetListResponse>("/pet", { params });
  return response.data;
}

/**
 * Buscar pet por ID
 */
export async function getPetById(id: string): Promise<Pet> {
  const response = await api.get<Pet>(`/pet/${id}`);
  return response.data;
}

/**
 * Atualizar pet
 */
export async function updatePet(id: string, data: UpdatePetData): Promise<Pet> {
  const response = await api.put<Pet>(`/pet/${id}`, data);
  return response.data;
}

/**
 * Deletar pet
 */
export async function deletePet(id: string): Promise<void> {
  await api.delete(`/pet/${id}`);
}
