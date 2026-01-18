"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  Button,
  Container,
  VStack,
  Center,
  Spinner,
} from "@chakra-ui/react";
import { toaster } from "@/lib/toaster";
import ClientModal from "@/components/ClientModal";
import PetModal from "@/components/PetModal";
import { DataTable } from "@/libs/DataTable";
import { useClients } from "@/hooks/useClients";
import { usePets } from "@/hooks/usePets";
import { CreatePetData } from "@/services/pet.service";
import {
  createClientColumns,
  ClientActionsHandlers,
} from "./clientTableConfig";
import { StatCard } from "./StatCard";
import { DashboardHeader } from "./DashboardHeader";
import {
  TOAST_MESSAGES,
  TOAST_DURATION,
  EMPTY_STATE_CONFIG,
  STATS_CONFIG,
} from "./constants";

/**
 * Página do Dashboard
 * Princípios SOLID aplicados:
 * - Single Responsibility: Cada componente tem uma única responsabilidade
 * - Open/Closed: Extensível através de configurações e factories
 * - Interface Segregation: Interfaces específicas para cada necessidade
 * - Dependency Inversion: Depende de abstrações (hooks, factories)
 */
export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [selectedClientName, setSelectedClientName] = useState<string>("");
  const { vet, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { clients, isLoading, loadClients, refreshClients } = useClients();
  const { addPet } = usePets(selectedClientId || undefined);
  const router = useRouter();

  // Montagem do componente
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Gerenciamento de autenticação e carregamento de dados
  useEffect(() => {
    if (!isMounted || authLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    loadClients();
  }, [isAuthenticated, authLoading, router, isMounted, loadClients]);

  // Handlers de ações
  const handleLogout = useCallback(async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  }, [logout, router]);

  const handleClientCreated = useCallback(() => {
    toaster.create({
      title: TOAST_MESSAGES.CLIENT_CREATED,
      type: "success",
      duration: TOAST_DURATION,
    });
    refreshClients();
  }, [refreshClients]);

  const handleOpenModal = useCallback(() => {
    setIsClientModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsClientModalOpen(false);
  }, []);

  const handleOpenPetModal = useCallback(
    (clientId: string, clientName: string) => {
      setSelectedClientId(clientId);
      setSelectedClientName(clientName);
      setIsPetModalOpen(true);
    },
    []
  );

  const handleClosePetModal = useCallback(() => {
    setIsPetModalOpen(false);
    setSelectedClientId(null);
    setSelectedClientName("");
  }, []);

  const handleCreatePet = useCallback(
    async (data: CreatePetData) => {
      try {
        await addPet(data);
        toaster.create({
          title: "Pet cadastrado com sucesso!",
          type: "success",
          duration: TOAST_DURATION,
        });
        refreshClients(); // Atualizar a lista de clientes para mostrar o novo pet
        handleClosePetModal();
      } catch (error: any) {
        toaster.create({
          title: "Erro ao cadastrar pet",
          description: error.response?.data?.message || "Tente novamente.",
          type: "error",
          duration: TOAST_DURATION,
        });
        throw error;
      }
    },
    [addPet, refreshClients, handleClosePetModal]
  );

  // Handlers de ações do cliente
  const clientActionHandlers: ClientActionsHandlers = useMemo(
    () => ({
      onView: (clientId: string) => {
        router.push(`/clients/${clientId}/pets`);
      },
      onEdit: (clientId: string) => {
        console.log("Editar cliente:", clientId);
        // TODO: Implementar modal de edição
      },
      onAddPet: (clientId: string) => {
        const client = clients.find((c) => c._id === clientId);
        if (client) {
          handleOpenPetModal(clientId, client.name);
        }
      },
    }),
    [clients, handleOpenPetModal, router]
  );

  // Configuração das colunas (memoizado)
  const columns = useMemo(
    () => createClientColumns(clientActionHandlers),
    [clientActionHandlers]
  );

  // Cálculo de estatísticas (memoizado)
  const stats = useMemo(() => {
    const totalClients = clients.length;
    const totalPets = clients.reduce(
      (acc, client) => acc + (client.pets?.length || 0),
      0
    );

    return {
      clients: totalClients,
      pets: totalPets,
    };
  }, [clients]);

  // Renderização de loading durante autenticação
  if (!isMounted || authLoading || !isAuthenticated) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" color="teal.500" />
      </Center>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <DashboardHeader
        userName={vet?.name}
        userEmail={vet?.email}
        onLogout={handleLogout}
      />

      <Container
        maxW="7xl"
        mx="auto"
        px={{ base: 4, md: 8, lg: 6 }}
        py={{ base: 4, md: 8 }}
      >
        <VStack gap={{ base: 6, md: 8 }} align="stretch">
          {/* Cards de Estatísticas */}
          <Box
            display="grid"
            gridTemplateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }}
            gap={4}
          >
            {STATS_CONFIG.map((config) => (
              <StatCard
                key={config.key}
                label={config.label}
                value={stats[config.key]}
                color={config.color}
              />
            ))}
          </Box>

          {/* Seção de Clientes */}
          <Box
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor="gray.200"
            shadow="sm"
            overflow="hidden"
          >
            {/* Header da seção */}
            <Box
              p={{ base: 4, md: 6 }}
              borderBottom="1px"
              borderColor="gray.200"
            >
              <VStack gap={3} align="stretch">
                <Box
                  display="flex"
                  justifyContent="space-between"
                  flexWrap="wrap"
                  gap={3}
                >
                  <VStack align="start" gap={1} flex="1" minW="0">
                    <Box
                      fontSize={{ base: "md", md: "lg" }}
                      fontWeight="600"
                      color="gray.800"
                    >
                      Clientes
                    </Box>
                    <Box
                      fontSize="sm"
                      color="gray.600"
                      display={{ base: "none", md: "block" }}
                    >
                      Gerencie os tutores cadastrados
                    </Box>
                  </VStack>
                  <Button
                    colorScheme="teal"
                    size={{ base: "sm", md: "md" }}
                    px={{ base: 4, md: 6 }}
                    flexShrink={0}
                    onClick={handleOpenModal}
                  >
                    + Novo
                  </Button>
                </Box>
              </VStack>
            </Box>

            {/* Conteúdo da Tabela */}
            <Box>
              <DataTable
                columns={columns}
                data={clients}
                isLoading={isLoading}
                emptyState={{
                  icon: EMPTY_STATE_CONFIG.icon,
                  title: EMPTY_STATE_CONFIG.title,
                  description: EMPTY_STATE_CONFIG.description,
                  action: {
                    label: EMPTY_STATE_CONFIG.actionLabel,
                    onClick: handleOpenModal,
                  },
                }}
                getRowKey={(client) => client._id}
              />
            </Box>
          </Box>
        </VStack>
      </Container>

      {/* Modal de cadastro de cliente */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={handleCloseModal}
        onClientCreated={handleClientCreated}
      />

      {/* Modal de cadastro de pet */}
      {selectedClientId && (
        <PetModal
          isOpen={isPetModalOpen}
          onClose={handleClosePetModal}
          onSubmit={handleCreatePet}
          ownerId={selectedClientId}
          ownerName={selectedClientName}
        />
      )}
    </Box>
  );
}
