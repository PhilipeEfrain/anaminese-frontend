"use client";

import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";
import ErrorModal from "@/components/ErrorModal";
import { setErrorHandler } from "@/services/api";

interface ErrorInfo {
  message: string;
  status?: number;
  details?: string;
}

interface ErrorContextData {
  showError: (error: ErrorInfo) => void;
}

const ErrorContext = createContext<ErrorContextData>({} as ErrorContextData);

export function ErrorProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<ErrorInfo>({
    message: "",
  });

  // Usar ref para garantir estabilidade da função
  const showErrorRef = useRef<(errorInfo: ErrorInfo) => void>();

  showErrorRef.current = (errorInfo: ErrorInfo) => {
    console.log("[ErrorContext] Mostrando erro:", errorInfo);
    setError(errorInfo);
    setIsOpen(true);
  };

  // Registrar o handler ANTES mesmo do componente montar
  if (typeof window !== "undefined" && !showErrorRef.current) {
    showErrorRef.current = (errorInfo: ErrorInfo) => {
      console.log("[ErrorContext] Mostrando erro (inicial):", errorInfo);
      setError(errorInfo);
      setIsOpen(true);
    };
  }

  const closeModal = () => {
    console.log("[ErrorContext] Fechando modal");
    setIsOpen(false);
  };

  // Registrar o handler estável na API
  useEffect(() => {
    console.log("[ErrorContext] Registrando handler na API");
    const handler = (errorInfo: ErrorInfo) => {
      if (showErrorRef.current) {
        showErrorRef.current(errorInfo);
      }
    };
    setErrorHandler(handler);

    return () => {
      console.log("[ErrorContext] Removendo handler da API");
      setErrorHandler(null);
    };
  }, []);

  return (
    <ErrorContext.Provider value={{ showError: showErrorRef.current }}>
      {children}
      <ErrorModal isOpen={isOpen} onClose={closeModal} error={error} />
    </ErrorContext.Provider>
  );
}

export function useError() {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error("useError deve ser usado dentro de um ErrorProvider");
  }
  return context;
}
