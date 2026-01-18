import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import { Client } from "@/types";
import { ColumnDef } from "@/libs/DataTable";
import { ActionMenu, ActionMenuItem } from "@/libs/ActionMenu";

/**
 * Interface para handlers de ações do cliente
 * Princípio: Interface Segregation - Interface específica para ações
 */
export interface ClientActionsHandlers {
  onView: (clientId: string) => void;
  onEdit: (clientId: string) => void;
  onAddPet: (clientId: string) => void;
}

/**
 * Factory para criar os itens do menu de ações
 * Princípio: Open/Closed - Aberto para extensão, fechado para modificação
 */
export function createClientMenuItems(
  client: Client,
  handlers: ClientActionsHandlers
): ActionMenuItem[] {
  return [
    {
      value: "view",
      label: "Visualizar",
      onClick: () => handlers.onView(client._id),
    },
    {
      value: "edit",
      label: "Editar",
      onClick: () => handlers.onEdit(client._id),
    },
    {
      value: "add-pet",
      label: "Adicionar Pet",
      onClick: () => handlers.onAddPet(client._id),
    },
  ];
}

/**
 * Factory para criar as colunas da tabela de clientes
 * Princípio: Single Responsibility - Responsável apenas por definir as colunas
 */
export function createClientColumns(
  handlers: ClientActionsHandlers
): ColumnDef<Client>[] {
  return [
    {
      key: "name",
      header: "Cliente",
      render: (client) => (
        <VStack align="start" gap={1}>
          <Text fontWeight="600" color="gray.950" fontSize="sm">
            {client.name}
          </Text>
          {client.email && (
            <Text fontSize="xs" color="gray.800">
              {client.email}
            </Text>
          )}
        </VStack>
      ),
    },
    {
      key: "phone",
      header: "Contato",
      render: (client) => (
        <Text color="gray.950" fontSize="sm">
          {client.phone}
        </Text>
      ),
    },
    {
      key: "address",
      header: "Endereço",
      render: (client) => (
        <Text color="gray.950" fontSize="sm" maxW="300px" lineClamp={2}>
          {client.address || "-"}
        </Text>
      ),
    },
    {
      key: "pets",
      header: "Pets",
      align: "center",
      render: (client) => (
        <Box
          display="inline-flex"
          bg="blue.50"
          color="blue.700"
          px={2.5}
          py={1}
          borderRadius="md"
          fontSize="sm"
          fontWeight="600"
        >
          {client.pets?.length || 0}
        </Box>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      align: "end",
      render: (client) => (
        <HStack justify="end">
          <ActionMenu
            items={createClientMenuItems(client, handlers)}
            variant="icon"
          />
        </HStack>
      ),
    },
  ];
}
