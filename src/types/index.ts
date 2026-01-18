export interface Vet {
  _id: string;
  email: string;
  name?: string;
  createdAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  vet: Vet;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name?: string;
}

export interface Client {
  _id: string;
  name: string;
  email?: string;
  phone: string;
  address?: string;
  pets?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Pet {
  _id: string;
  name: string;
  species: string;
  breed?: string;
  age?: number;
  owner: string | Client;
  anamneses?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Anamnese {
  _id: string;
  pet: string | Pet;
  reason: string;
  clinicalHistory?: {
    previousIllnesses?: string;
    surgeries?: string;
    medications?: string;
    vaccinations?: string;
  };
  symptoms?: {
    description?: string;
    duration?: string;
    severity?: string;
  };
  physicalExam?: {
    temperature?: number;
    heartRate?: number;
    respiratoryRate?: number;
    weight?: number;
    generalCondition?: string;
  };
  assessment?: string;
  plan?: {
    diagnosis?: string;
    treatment?: string;
    recommendations?: string;
  };
  status?: "pending" | "in-progress" | "completed";
  date?: string;
  createdAt?: string;
  updatedAt?: string;
}
