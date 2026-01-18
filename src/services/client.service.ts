import api from "./api";
import { Client } from "@/types";

export interface CreateClientData {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  vets?: string[];
}

export interface UpdateClientData {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export interface ClientListResponse {
  data: Client[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Criar novo cliente (tutor)
 */
export async function createClient(data: CreateClientData): Promise<Client> {
  const response = await api.post<Client>("/client", data);
  return response.data;
}

/**
 * Listar clientes com paginação
 */
export async function getClients(params?: {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
}): Promise<ClientListResponse> {
  const response = await api.get<ClientListResponse>("/client", { params });
  return response.data;
}

/**
 * Buscar cliente por ID
 */
export async function getClientById(id: string): Promise<Client> {
  const response = await api.get<Client>(`/client/${id}`);
  return response.data;
}

/**
 * Atualizar cliente
 */
export async function updateClient(
  id: string,
  data: UpdateClientData
): Promise<Client> {
  const response = await api.put<Client>(`/client/${id}`, data);
  return response.data;
}

/**
 * Deletar cliente
 */
export async function deleteClient(id: string): Promise<void> {
  await api.delete(`/client/${id}`);
}
