"use client";

import React from "react";
import { BaseModal } from "@/libs/BaseModal";
import { Text, VStack, HStack, Button } from "@chakra-ui/react";
import { AlertTriangle } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  variant?: "danger" | "warning" | "info";
}

/**
 * Modal de confirmação reutilizável
 */
export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  isLoading = false,
  variant = "danger",
}: ConfirmModalProps) {
  const variantColors = {
    danger: {
      bg: "red.50",
      iconColor: "red.500",
      buttonScheme: "red",
    },
    warning: {
      bg: "orange.50",
      iconColor: "orange.500",
      buttonScheme: "orange",
    },
    info: {
      bg: "blue.50",
      iconColor: "blue.500",
      buttonScheme: "blue",
    },
  };

  const colors = variantColors[variant];

  const handleConfirm = () => {
    onConfirm();
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      closeOnBackdropClick={!isLoading}
    >
      <VStack gap={6} align="stretch">
        <HStack gap={3} p={4} bg={colors.bg} borderRadius="lg">
          <AlertTriangle size={24} color={colors.iconColor} />
          <Text color="gray.800" fontSize="sm" flex="1">
            {message}
          </Text>
        </HStack>

        <HStack justify="flex-end" gap={3}>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            size="md"
          >
            {cancelText}
          </Button>
          <Button
            colorScheme={colors.buttonScheme}
            onClick={handleConfirm}
            loading={isLoading}
            size="md"
          >
            {confirmText}
          </Button>
        </HStack>
      </VStack>
    </BaseModal>
  );
}
