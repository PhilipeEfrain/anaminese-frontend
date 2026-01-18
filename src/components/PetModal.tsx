"use client";

import React, { useState, useEffect } from "react";
import { Input, VStack } from "@chakra-ui/react";
import { Field } from "@chakra-ui/react/field";
import { CreatePetData, UpdatePetData } from "@/services/pet.service";
import { BaseModal } from "@/libs/BaseModal";
import { Pet } from "@/types";

interface PetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePetData | UpdatePetData) => Promise<void>;
  ownerId: string;
  ownerName?: string;
  mode?: "create" | "edit";
  petData?: Pet;
}

/**
 * Modal para cadastro/edição de pet
 */
export default function PetModal({
  isOpen,
  onClose,
  onSubmit,
  ownerId,
  ownerName,
  mode = "create",
  petData,
}: PetModalProps) {
  const [formData, setFormData] = useState<CreatePetData>({
    name: "",
    species: "",
    breed: "",
    age: undefined,
    owner: ownerId,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preencher o formulário quando estiver em modo de edição
  useEffect(() => {
    if (mode === "edit" && petData) {
      setFormData({
        name: petData.name,
        species: petData.species,
        breed: petData.breed || "",
        age: petData.age,
        owner: ownerId,
      });
    } else if (mode === "create") {
      setFormData({
        name: "",
        species: "",
        breed: "",
        age: undefined,
        owner: ownerId,
      });
    }
  }, [mode, petData, ownerId, isOpen]);

  const handleChange = (field: keyof CreatePetData, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      // Reset form
      setFormData({
        name: "",
        species: "",
        breed: "",
        age: undefined,
        owner: ownerId,
      });
      onClose();
    } catch (error) {
      console.error("Erro ao criar pet:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name.trim() && formData.species.trim();

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: "",
        species: "",
        breed: "",
        age: undefined,
        owner: ownerId,
      });
      onClose();
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title={mode === "edit" ? "Editar Pet" : "Cadastrar novo Pet"}
      size="md"
      closeOnBackdropClick={!isSubmitting}
    >
      <form onSubmit={handleSubmit}>
        {ownerName && (
          <div
            style={{
              marginBottom: "24px",
              marginTop: "-8px",
              padding: "12px 16px",
              backgroundColor: "#F7FAFC",
              borderRadius: "8px",
              borderLeft: "3px solid #319795",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#718096",
                marginBottom: "4px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                fontWeight: "600",
              }}
            >
              Tutor
            </div>
            <div
              style={{ fontSize: "15px", color: "#2D3748", fontWeight: "600" }}
            >
              {ownerName}
            </div>
          </div>
        )}

        <VStack gap={4} align="stretch" mb={6}>
          <Field.Root required>
            <Field.Label fontWeight="600" color="gray.700" mb={2}>
              Nome do Pet
            </Field.Label>
            <Input
              placeholder="Ex: Rex, Mimi, etc."
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              color="gray.800"
              _placeholder={{ color: "gray.400" }}
            />
          </Field.Root>

          <Field.Root required>
            <Field.Label fontWeight="600" color="gray.700" mb={2}>
              Espécie
            </Field.Label>
            <Input
              placeholder="Ex: Cão, Gato, Ave, etc."
              value={formData.species}
              onChange={(e) => handleChange("species", e.target.value)}
              required
              color="gray.800"
              _placeholder={{ color: "gray.400" }}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label fontWeight="600" color="gray.700" mb={2}>
              Raça
            </Field.Label>
            <Field.HelperText>Opcional</Field.HelperText>
            <Input
              placeholder="Ex: Labrador, Persa, etc."
              value={formData.breed}
              onChange={(e) => handleChange("breed", e.target.value)}
              color="gray.800"
              _placeholder={{ color: "gray.400" }}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label fontWeight="600" color="gray.700" mb={2}>
              Idade (anos)
            </Field.Label>
            <Field.HelperText>Opcional</Field.HelperText>
            <Input
              type="number"
              min="0"
              step="1"
              placeholder="Ex: 3"
              value={formData.age || ""}
              onChange={(e) => {
                const value = e.target.value;
                handleChange(
                  "age",
                  value ? parseInt(value, 10) : (undefined as any)
                );
              }}
              color="gray.800"
              _placeholder={{ color: "gray.400" }}
            />
          </Field.Root>
        </VStack>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            marginTop: "24px",
          }}
        >
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #E2E8F0",
              backgroundColor: "white",
              color: "#4A5568",
              fontWeight: "500",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.5 : 1,
            }}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            style={{
              padding: "10px 24px",
              borderRadius: "8px",
              border: "none",
              backgroundColor:
                !isFormValid || isSubmitting ? "#CBD5E0" : "#319795",
              color: "white",
              fontWeight: "500",
              cursor: !isFormValid || isSubmitting ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {isSubmitting && (
              <span
                style={{
                  width: "16px",
                  height: "16px",
                  border: "2px solid white",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  animation: "spin 0.6s linear infinite",
                }}
              />
            )}
            {mode === "edit" ? "Salvar Alterações" : "Cadastrar Pet"}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}
