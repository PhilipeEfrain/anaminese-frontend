"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Vet, AuthResponse, LoginCredentials, RegisterData } from "@/types";
import { authService } from "@/services/auth.service";

interface AuthContextData {
  vet: Vet | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [vet, setVet] = useState<Vet | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se há token salvo
    const token = localStorage.getItem("accessToken");
    const savedVet = localStorage.getItem("vet");

    console.log("[AuthContext] Iniciando verificação de autenticação", {
      token: !!token,
      savedVet,
    });

    if (token && savedVet && savedVet !== "undefined") {
      try {
        const parsed = JSON.parse(savedVet);
        setVet(parsed);
        console.log("[AuthContext] Vet carregado do localStorage", parsed);
      } catch (error) {
        console.error("[AuthContext] Erro ao fazer parse do vet:", error);
        localStorage.removeItem("vet");
      }
    }
    setIsLoading(false);
    console.log("[AuthContext] Carregamento concluído");
  }, []);

  const login = async (credentials: LoginCredentials) => {
    console.log("[AuthContext] Iniciando login...");
    const response: AuthResponse = await authService.login(credentials);

    console.log("[AuthContext] Login bem-sucedido", response);

    localStorage.setItem("accessToken", response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);

    // Usar dados do vet que já vêm na resposta
    const vetData = response.vet;
    console.log("[AuthContext] Dados do vet:", vetData);
    
    localStorage.setItem("vet", JSON.stringify(vetData));
    setVet(vetData);

    console.log("[AuthContext] Estado vet atualizado");
  };

  const register = async (data: RegisterData) => {
    const response: AuthResponse = await authService.register(data);

    localStorage.setItem("accessToken", response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);

    // Usar dados do vet que já vêm na resposta
    const vetData = response.vet;
    console.log("[AuthContext] Dados do vet após registro:", vetData);
    
    localStorage.setItem("vet", JSON.stringify(vetData));
    setVet(vetData);
  };

  const logout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    if (refreshToken) {
      try {
        await authService.logout(refreshToken);
      } catch (error) {
        console.error("Erro ao fazer logout:", error);
      }
    }

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("vet");

    setVet(null);
  };

  return (
    <AuthContext.Provider
      value={{
        vet,
        isAuthenticated: !!vet,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
