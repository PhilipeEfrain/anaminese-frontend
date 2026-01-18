import api from "./api";

export interface ClinicalHistory {
  previousIllnesses?: string;
  surgeries?: string;
  allergies?: string;
  currentMedications?: string;
}

export interface Symptoms {
  description?: string;
  duration?: string;
  intensity?: string;
}

export interface PhysicalExam {
  temperature?: string;
  weight?: string;
  heartRate?: string;
  respiratoryRate?: string;
  generalCondition?: string;
}

export interface Assessment {
  diagnosis?: string;
  differentialDiagnosis?: string;
}

export interface Plan {
  treatment?: string;
  medications?: string;
  recommendations?: string;
  followUp?: string;
}

export interface Anamnese {
  _id: string;
  pet: string;
  reason: string;
  clinicalHistory?: ClinicalHistory;
  symptoms?: Symptoms;
  physicalExam?: PhysicalExam;
  assessment?: Assessment;
  plan?: Plan;
  status?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAnamneseData {
  pet: string;
  reason: string;
  clinicalHistory?: ClinicalHistory;
  symptoms?: Symptoms;
  physicalExam?: PhysicalExam;
  assessment?: Assessment;
  plan?: Plan;
}

export interface UpdateAnamneseData {
  reason?: string;
  clinicalHistory?: ClinicalHistory;
  symptoms?: Symptoms;
  physicalExam?: PhysicalExam;
  assessment?: Assessment;
  plan?: Plan;
  status?: string;
}

/**
 * Criar nova anamnese
 */
export async function createAnamnese(data: CreateAnamneseData): Promise<Anamnese> {
  const response = await api.post<Anamnese>("/anamnese", data);
  return response.data;
}

/**
 * Listar anamneses com filtros
 */
export async function getAnamneses(params?: {
  page?: number;
  limit?: number;
  search?: string;
  pet?: string;
  status?: string;
}): Promise<{ data: Anamnese[]; total: number }> {
  const response = await api.get<{ data: Anamnese[]; total: number }>("/anamnese", { params });
  return response.data;
}

/**
 * Buscar anamnese por ID
 */
export async function getAnamneseById(id: string): Promise<Anamnese> {
  const response = await api.get<Anamnese>(`/anamnese/${id}`);
  return response.data;
}

/**
 * Buscar última anamnese de um pet
 */
export async function getLastAnamneseByPet(petId: string): Promise<Anamnese | null> {
  try {
    const response = await getAnamneses({ pet: petId, limit: 1 });
    return response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    return null;
  }
}
