"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { BaseModal, ModalFooterButtons } from "@/libs/BaseModal";

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClientCreated: () => void;
}

interface ClientFormData {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export default function ClientModal({
  isOpen,
  onClose,
  onClientCreated,
}: ClientModalProps) {
  const { vet } = useAuth();
  const [formData, setFormData] = useState<ClientFormData>({
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const api = (await import("@/services/api")).default;
      const { createClient } = await import("@/services/client.service");

      console.log("[ClientModal] Vet logado:", vet);
      console.log("[ClientModal] Vet ID:", vet?._id);

      // Incluir o veterinário logado no payload
      const payload = {
        ...formData,
        vets: vet?._id ? [vet._id] : [],
      };

      console.log("[ClientModal] Payload a ser enviado:", payload);

      await createClient(payload);

      // Limpar formulário
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
      });

      onClientCreated();
      onClose();
    } catch (error) {
      // Erro já tratado pelo interceptor
      console.error("Erro ao criar cliente:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
      });
      onClose();
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Cadastrar Novo Tutor"
      size="md"
      closeOnBackdropClick={!isSubmitting}
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Nome */}
          <div>
            <label
              htmlFor="name"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#2d3748",
                marginBottom: "8px",
              }}
            >
              Nome <span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Nome completo do tutor"
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "14px",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                outline: "none",
                transition: "all 0.2s",
                backgroundColor: isSubmitting ? "#f7fafc" : "white",
                color: "#2d3748",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#3182ce";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(49, 130, 206, 0.1)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Telefone */}
          <div>
            <label
              htmlFor="phone"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#2d3748",
                marginBottom: "8px",
              }}
            >
              Telefone <span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="(00) 00000-0000"
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "14px",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                outline: "none",
                transition: "all 0.2s",
                backgroundColor: isSubmitting ? "#f7fafc" : "white",
                color: "#2d3748",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#3182ce";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(49, 130, 206, 0.1)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#2d3748",
                marginBottom: "8px",
              }}
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="email@exemplo.com"
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "14px",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                outline: "none",
                transition: "all 0.2s",
                backgroundColor: isSubmitting ? "#f7fafc" : "white",
                color: "#2d3748",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#3182ce";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(49, 130, 206, 0.1)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Endereço */}
          <div>
            <label
              htmlFor="address"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#2d3748",
                marginBottom: "8px",
              }}
            >
              Endereço
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Rua, número, bairro, cidade"
              rows={3}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "14px",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                outline: "none",
                transition: "all 0.2s",
                backgroundColor: isSubmitting ? "#f7fafc" : "white",
                resize: "vertical",
                fontFamily: "inherit",
                color: "#2d3748",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#3182ce";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(49, 130, 206, 0.1)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
        </div>

        {/* Buttons */}
        <ModalFooterButtons
          onCancel={handleClose}
          cancelLabel="Cancelar"
          confirmLabel={isSubmitting ? "Cadastrando..." : "Cadastrar Tutor"}
          isLoading={isSubmitting}
        />
      </form>
    </BaseModal>
  );
}
