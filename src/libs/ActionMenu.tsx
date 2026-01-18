"use client";

import React, { ReactNode } from "react";
import { Menu, IconButton, Button, Portal } from "@chakra-ui/react";
import { MoreVertical } from "lucide-react";

/**
 * Interface para definir um item de menu
 */
export interface ActionMenuItem {
  value: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  color?: string;
}

/**
 * Props do componente ActionMenu
 */
export interface ActionMenuProps {
  items: ActionMenuItem[];
  variant?: "icon" | "button";
  buttonLabel?: string;
  size?: "xs" | "sm" | "md" | "lg";
  colorScheme?: string;
  ariaLabel?: string;
  placement?:
    | "bottom-start"
    | "bottom-end"
    | "top-start"
    | "top-end"
    | "right-start"
    | "right-end"
    | "left-start"
    | "left-end";
}

/**
 * Componente de menu de ações flutuante reutilizável
 *
 * Features:
 * - Menu flutuante com posicionamento customizável
 * - Suporte a ícones nos itens
 * - Duas variantes: ícone ou botão
 * - Acessível (ARIA labels)
 * - Estilização moderna com hover states
 *
 * @example
 * ```tsx
 * <ActionMenu
 *   items={[
 *     { value: "edit", label: "Editar", onClick: handleEdit },
 *     { value: "delete", label: "Excluir", onClick: handleDelete, color: "red" }
 *   ]}
 *   variant="icon"
 *   placement="bottom-end"
 * />
 * ```
 */

export function ActionMenu({
  items,
  variant = "icon",
  buttonLabel = "Ações",
  size = "sm",
  colorScheme = "gray",
  ariaLabel = "Menu de ações",
  placement = "bottom-start",
}: ActionMenuProps) {
  const handleItemClick = (item: ActionMenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <Menu.Root lazyMount unmountOnExit>
      <Menu.Trigger asChild>
        {variant === "icon" ? (
          <IconButton
            variant="ghost"
            size={size}
            aria-label={ariaLabel}
            colorScheme={colorScheme}
          >
            <MoreVertical size={18} />
          </IconButton>
        ) : (
          <Button
            size={size}
            variant="outline"
            colorScheme={colorScheme}
            width={{ base: "full", md: "auto" }}
          >
            {buttonLabel}
            <MoreVertical size={16} style={{ marginLeft: "8px" }} />
          </Button>
        )}
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content
            minW="200px"
            shadow="lg"
            borderRadius="md"
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            py={2}
          >
            {items.map((item) => (
              <Menu.Item
                key={item.value}
                value={item.value}
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
                color={item.color}
                px={4}
                py={2.5}
                fontSize="sm"
                cursor={item.disabled ? "not-allowed" : "pointer"}
                _hover={{
                  bg: item.disabled ? "transparent" : "gray.50",
                }}
              >
                {item.icon && (
                  <span style={{ marginRight: "8px", display: "inline-flex" }}>
                    {item.icon}
                  </span>
                )}
                {item.label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
