"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  Button,
  Container,
  VStack,
  HStack,
  Text,
  Grid,
  Spinner,
  Center,
  IconButton,
} from "@chakra-ui/react";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toaster } from "@/lib/toaster";
import { Client, Pet } from "@/types";
import { ActionMenu, ActionMenuItem } from "@/libs/ActionMenu";
import { getClientById } from "@/services/client.service";
import { usePets } from "@/hooks/usePets";
import { DataTable, ColumnDef } from "@/libs/DataTable";
import PetModal from "@/components/PetModal";
import { ConfirmModal } from "@/components/ConfirmModal";
import { CreatePetData } from "@/services/pet.service";
import { Input } from "@chakra-ui/react";
import { Field } from "@chakra-ui/react/field";
import { DashboardHeader } from "@/app/dashboard/DashboardHeader";

/**
 * Página de gerenciamento de pets de um cliente específico
 */
export default function ClientPetsPage() {
  const router = useRouter();
  const params = useParams();
  const clientId = params?.id as string;

  const { vet, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [client, setClient] = useState<Client | null>(null);
  const [isLoadingClient, setIsLoadingClient] = useState(true);
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);
  const [petModalMode, setPetModalMode] = useState<"create" | "edit">("create");
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [petToDelete, setPetToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isConfirmObitOpen, setIsConfirmObitOpen] = useState(false);
  const [petForObit, setPetForObit] = useState<string | null>(null);
  const [isIndicatingObit, setIsIndicatingObit] = useState(false);

  const { pets, isLoading, loadPets, addPet, removePet, editPet } =
    usePets(clientId);

  // Verificar autenticação
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  // Carregar dados do cliente
  useEffect(() => {
    const fetchClient = async () => {
      if (!clientId) return;

      try {
        setIsLoadingClient(true);
        const clientData = await getClientById(clientId);
        setClient(clientData);
      } catch (error) {
        console.error("Erro ao carregar cliente:", error);
        toaster.create({
          title: "Erro ao carregar dados do tutor",
          description: "Não foi possível carregar as informações do tutor.",
          type: "error",
        });
        router.push("/dashboard");
      } finally {
        setIsLoadingClient(false);
      }
    };

    fetchClient();
  }, [clientId, router]);

  // Carregar pets do cliente
  useEffect(() => {
    if (clientId) {
      loadPets();
    }
  }, [clientId, loadPets]);

  const handleBack = () => {
    router.push("/dashboard");
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  const handleOpenPetModal = () => {
    setPetModalMode("create");
    setSelectedPet(null);
    setIsPetModalOpen(true);
  };

  const handleClosePetModal = () => {
    setIsPetModalOpen(false);
    setSelectedPet(null);
  };

  const handleSavePet = async (data: CreatePetData) => {
    try {
      if (petModalMode === "edit" && selectedPet) {
        // Modo de edição
        await editPet(selectedPet._id, {
          name: data.name,
          species: data.species,
          breed: data.breed,
          age: data.age,
        });
        toaster.create({
          title: "Pet atualizado com sucesso!",
          type: "success",
        });
      } else {
        // Modo de criação
        await addPet(data);
        toaster.create({
          title: "Pet cadastrado com sucesso!",
          type: "success",
        });
      }
    } catch (error: any) {
      toaster.create({
        title:
          petModalMode === "edit"
            ? "Erro ao atualizar pet"
            : "Erro ao cadastrar pet",
        description: error.response?.data?.message || "Tente novamente.",
        type: "error",
      });
      throw error;
    }
  };

  const handleDeletePet = async (petId: string) => {
    setPetToDelete(petId);
    setIsConfirmDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!petToDelete) return;

    setIsDeleting(true);
    try {
      await removePet(petToDelete);
      toaster.create({
        title: "Pet excluído com sucesso!",
        type: "success",
      });
      setIsConfirmDeleteOpen(false);
      setPetToDelete(null);
    } catch (error: any) {
      toaster.create({
        title: "Erro ao excluir pet",
        description: error.response?.data?.message || "Tente novamente.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditPet = (petId: string) => {
    const pet = pets.find((p) => p._id === petId);
    if (pet) {
      setSelectedPet(pet);
      setPetModalMode("edit");
      setIsPetModalOpen(true);
    }
  };

  const handleRequestAnamnesis = (petId: string) => {
    console.log("Pedir pré-anamnese para pet:", petId);
    // TODO: Implementar envio de link de pré-anamnese
  };

  const handleViewAnamnesis = (petId: string) => {
    router.push(`/clients/${clientId}/pets/${petId}/anamnese`);
  };

  const handleIndicateObit = async (petId: string) => {
    setPetForObit(petId);
    setIsConfirmObitOpen(true);
  };

  const handleConfirmObit = async () => {
    if (!petForObit) return;

    setIsIndicatingObit(true);
    try {
      // TODO: Implementar indicação de óbito no backend
      console.log("Indicar óbito do pet:", petForObit);

      toaster.create({
        title: "Óbito registrado",
        description: "O óbito do pet foi registrado com sucesso.",
        type: "info",
      });

      setIsConfirmObitOpen(false);
      setPetForObit(null);
    } catch (error: any) {
      toaster.create({
        title: "Erro ao registrar óbito",
        description: error.response?.data?.message || "Tente novamente.",
        type: "error",
      });
    } finally {
      setIsIndicatingObit(false);
    }
  };

  const createPetMenuItems = (pet: Pet): ActionMenuItem[] => [
    {
      value: "edit",
      label: "Editar",
      onClick: () => handleEditPet(pet._id),
    },
    {
      value: "request-anamnesis",
      label: "Pedir Pré Anamnese",
      onClick: () => handleRequestAnamnesis(pet._id),
    },
    {
      value: "view-anamnesis",
      label: "Ver/Criar Anamnese",
      onClick: () => handleViewAnamnesis(pet._id),
    },
    {
      value: "indicate-obit",
      label: "Indicar Óbito",
      onClick: () => handleIndicateObit(pet._id),
    },
    {
      value: "delete",
      label: "Excluir",
      onClick: () => handleDeletePet(pet._id),
    },
  ];

  // Colunas da tabela de pets
  const columns: ColumnDef<Pet>[] = [
    {
      key: "name",
      header: "Nome",
      render: (pet: Pet) => (
        <Text color="gray.950" fontSize="sm" fontWeight="600">
          {pet.name}
        </Text>
      ),
    },
    {
      key: "species",
      header: "Espécie",
      render: (pet: Pet) => (
        <Text color="gray.950" fontSize="sm">
          {pet.species}
        </Text>
      ),
    },
    {
      key: "breed",
      header: "Raça",
      render: (pet: Pet) => (
        <Text color="gray.950" fontSize="sm">
          {pet.breed || "-"}
        </Text>
      ),
    },
    {
      key: "age",
      header: "Idade",
      render: (pet: Pet) => (
        <Text color="gray.950" fontSize="sm">
          {pet.age ? `${pet.age} anos` : "-"}
        </Text>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      align: "end",
      render: (pet: Pet) => (
        <HStack justify="end">
          <ActionMenu items={createPetMenuItems(pet)} variant="icon" />
        </HStack>
      ),
    },
  ];

  if (authLoading || isLoadingClient) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" color="teal.500" />
      </Center>
    );
  }

  if (!client) {
    return null;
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
          {/* Botão de Voltar */}
          <HStack>
            <IconButton
              size="sm"
              variant="ghost"
              aria-label="Voltar"
              onClick={handleBack}
            >
              <ArrowLeft size={20} />
            </IconButton>
            <Text fontSize={{ base: "sm", md: "md" }} color="gray.600">
              Voltar para o dashboard
            </Text>
          </HStack>

          {/* Card de Informações do Tutor */}
          <Box
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor="gray.200"
            shadow="sm"
            overflow="hidden"
          >
            <Box
              p={{ base: 4, md: 6 }}
              borderBottom="1px"
              borderColor="gray.200"
            >
              <VStack align="start" gap={1}>
                <Box
                  fontSize={{ base: "md", md: "lg" }}
                  fontWeight="600"
                  color="gray.800"
                >
                  Informações do Tutor
                </Box>
                <Box
                  fontSize="sm"
                  color="gray.600"
                  display={{ base: "none", md: "block" }}
                >
                  Dados cadastrais do tutor
                </Box>
              </VStack>
            </Box>
            <Box p={{ base: 4, md: 6 }}>
              <Grid
                templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                gap={4}
              >
                <Field.Root readOnly>
                  <Field.Label fontWeight="600" color="gray.700" mb={2}>
                    Nome
                  </Field.Label>
                  <Input
                    value={client.name}
                    disabled
                    bg="gray.100"
                    color="gray.700"
                    fontWeight="500"
                    _disabled={{ opacity: 1, cursor: "not-allowed" }}
                  />
                </Field.Root>
                <Field.Root readOnly>
                  <Field.Label fontWeight="600" color="gray.700" mb={2}>
                    Telefone
                  </Field.Label>
                  <Input
                    value={client.phone}
                    disabled
                    bg="gray.100"
                    color="gray.700"
                    fontWeight="500"
                    _disabled={{ opacity: 1, cursor: "not-allowed" }}
                  />
                </Field.Root>
                {client.email && (
                  <Field.Root readOnly>
                    <Field.Label fontWeight="600" color="gray.700" mb={2}>
                      Email
                    </Field.Label>
                    <Input
                      value={client.email}
                      disabled
                      bg="gray.100"
                      color="gray.700"
                      fontWeight="500"
                      _disabled={{ opacity: 1, cursor: "not-allowed" }}
                    />
                  </Field.Root>
                )}
                {client.address && (
                  <Field.Root readOnly>
                    <Field.Label fontWeight="600" color="gray.700" mb={2}>
                      Endereço
                    </Field.Label>
                    <Input
                      value={client.address}
                      disabled
                      bg="gray.100"
                      color="gray.700"
                      fontWeight="500"
                      _disabled={{ opacity: 1, cursor: "not-allowed" }}
                    />
                  </Field.Root>
                )}
              </Grid>
            </Box>
          </Box>

          {/* Card de Pets */}
          <Box
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor="gray.200"
            shadow="sm"
            overflow="hidden"
          >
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
                      Pets de {client.name}
                    </Box>
                    <Box
                      fontSize="sm"
                      color="gray.600"
                      display={{ base: "none", md: "block" }}
                    >
                      Gerencie os pets cadastrados para este tutor
                    </Box>
                  </VStack>
                  <Button
                    colorScheme="teal"
                    size={{ base: "sm", md: "md" }}
                    px={{ base: 4, md: 6 }}
                    flexShrink={0}
                    onClick={handleOpenPetModal}
                  >
                    + Novo Pet
                  </Button>
                </Box>
              </VStack>
            </Box>

            <Box>
              <DataTable
                columns={columns}
                data={pets}
                isLoading={isLoading}
                getRowKey={(pet) => pet._id}
                emptyState={{
                  icon: "🐾",
                  title: "Nenhum pet cadastrado",
                  description: "Comece adicionando o primeiro pet deste tutor.",
                }}
              />
            </Box>
          </Box>
        </VStack>
      </Container>

      {/* Modal de Cadastro/Edição */}
      <PetModal
        isOpen={isPetModalOpen}
        onClose={handleClosePetModal}
        onSubmit={handleSavePet}
        ownerId={clientId}
        ownerName={client.name}
        mode={petModalMode}
        petData={selectedPet || undefined}
      />

      {/* Modal de Confirmação de Exclusão */}
      <ConfirmModal
        isOpen={isConfirmDeleteOpen}
        onClose={() => {
          setIsConfirmDeleteOpen(false);
          setPetToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Excluir Pet"
        message="Tem certeza que deseja excluir este pet? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        cancelText="Cancelar"
        isLoading={isDeleting}
        variant="danger"
      />

      {/* Modal de Confirmação de Óbito */}
      <ConfirmModal
        isOpen={isConfirmObitOpen}
        onClose={() => {
          setIsConfirmObitOpen(false);
          setPetForObit(null);
        }}
        onConfirm={handleConfirmObit}
        title="Indicar Óbito"
        message="Tem certeza que deseja indicar o óbito deste pet? Esta informação será registrada no sistema."
        confirmText="Confirmar Óbito"
        cancelText="Cancelar"
        isLoading={isIndicatingObit}
        variant="warning"
      />
    </Box>
  );
}
