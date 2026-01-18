"use client";

import React, { ReactNode } from "react";
import { X } from "lucide-react";

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  closeOnEsc?: boolean;
}

const sizeMap = {
  sm: "400px",
  md: "500px",
  lg: "700px",
  xl: "900px",
};

export function BaseModal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEsc = true,
}: BaseModalProps) {
  React.useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose, closeOnEsc]);

  if (!isOpen) return null;

  const handleBackdropClick = () => {
    if (closeOnBackdropClick) {
      onClose();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 0.2s ease-out",
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={handleBackdropClick}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
      />

      {/* Modal Content */}
      <div
        style={{
          position: "relative",
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "32px",
          width: "90%",
          maxWidth: sizeMap[size],
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
          animation: "slideUp 0.3s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "600",
              color: "#1a202c",
            }}
          >
            {title}
          </h2>
          {showCloseButton && (
            <button
              onClick={onClose}
              style={{
                padding: "8px",
                borderRadius: "8px",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f7fafc";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <X size={20} color="#718096" />
            </button>
          )}
        </div>

        {/* Body */}
        <div>{children}</div>

        {/* Footer */}
        {footer && (
          <div
            style={{
              marginTop: "24px",
              paddingTop: "24px",
              borderTop: "1px solid #e2e8f0",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// Componente auxiliar para botões do footer
export interface ModalFooterButtonsProps {
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelLabel?: string;
  confirmLabel?: string;
  isLoading?: boolean;
  confirmDisabled?: boolean;
}

export function ModalFooterButtons({
  onCancel,
  onConfirm,
  cancelLabel = "Cancelar",
  confirmLabel = "Confirmar",
  isLoading = false,
  confirmDisabled = false,
}: ModalFooterButtonsProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        justifyContent: "flex-end",
      }}
    >
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          style={{
            padding: "12px 24px",
            fontSize: "14px",
            fontWeight: "500",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            backgroundColor: "white",
            color: "#4a5568",
            cursor: isLoading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            opacity: isLoading ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.backgroundColor = "#f7fafc";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "white";
          }}
        >
          {cancelLabel}
        </button>
      )}
      {onConfirm && (
        <button
          type="button"
          onClick={onConfirm}
          disabled={isLoading || confirmDisabled}
          style={{
            padding: "12px 24px",
            fontSize: "14px",
            fontWeight: "500",
            borderRadius: "8px",
            border: "none",
            backgroundColor:
              isLoading || confirmDisabled ? "#90cdf4" : "#3182ce",
            color: "white",
            cursor: isLoading || confirmDisabled ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            if (!isLoading && !confirmDisabled) {
              e.currentTarget.style.backgroundColor = "#2c5aa0";
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading && !confirmDisabled) {
              e.currentTarget.style.backgroundColor = "#3182ce";
            }
          }}
        >
          {isLoading ? "Carregando..." : confirmLabel}
        </button>
      )}
    </div>
  );
}
