"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import { BaseModal } from "@/libs/BaseModal";

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  error: {
    message: string;
    status?: number;
    details?: string;
  };
}

export default function ErrorModal({
  isOpen,
  onClose,
  error,
}: ErrorModalProps) {
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      size="sm"
      showCloseButton={true}
    >
      {/* Ícone de erro */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            backgroundColor: "#fee2e2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlertCircle size={36} color="#dc2626" strokeWidth={2} />
        </div>
      </div>

      {/* Título */}
      <h3
        style={{
          fontSize: "1.25rem",
          fontWeight: 600,
          color: "#111827",
          textAlign: "center",
          marginBottom: "0.75rem",
        }}
      >
        Ops... algo deu errado!
      </h3>

      {/* Mensagem */}
      <p
        style={{
          color: "#6b7280",
          fontSize: "0.95rem",
          lineHeight: "1.6",
          textAlign: "center",
          marginBottom: "0.5rem",
        }}
      >
        {error.message}
      </p>

      {/* Código de erro */}
      {error.status && (
        <p
          style={{
            color: "#9ca3af",
            fontSize: "0.875rem",
            textAlign: "center",
            fontWeight: 500,
          }}
        >
          Código: {error.status}
        </p>
      )}

      {/* Botão */}
      <div
        style={{
          marginTop: "2rem",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <button
          onClick={onClose}
          style={{
            padding: "0.75rem 2rem",
            backgroundColor: "#dc2626",
            color: "white",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "0.95rem",
            transition: "all 0.2s",
            boxShadow: "0 4px 6px -1px rgba(220, 38, 38, 0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#b91c1c";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 6px 8px -1px rgba(220, 38, 38, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#dc2626";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 4px 6px -1px rgba(220, 38, 38, 0.3)";
          }}
        >
          Entendi
        </button>
      </div>
    </BaseModal>
  );
}
