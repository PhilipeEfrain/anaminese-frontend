"use client";

import { useEffect, useState } from "react";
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
  Textarea,
} from "@chakra-ui/react";
import { ArrowLeft, Save } from "lucide-react";
import { toaster } from "@/lib/toaster";
import { Client, Pet } from "@/types";
import { getClientById } from "@/services/client.service";
import { getPetById } from "@/services/pet.service";
import {
  createAnamnese,
  getLastAnamneseByPet,
  CreateAnamneseData,
  Anamnese,
} from "@/services/anamnese.service";
import { Input } from "@chakra-ui/react";
import { Field } from "@chakra-ui/react/field";
import { DashboardHeader } from "@/app/dashboard/DashboardHeader";

export default function AnamnesesPage() {
  const router = useRouter();
  const params = useParams();
  const clientId = params?.id as string;
  const petId = params?.petId as string;

  const { vet, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [client, setClient] = useState<Client | null>(null);
  const [pet, setPet] = useState<Pet | null>(null);
  const [anamnese, setAnamnese] = useState<Anamnese | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<CreateAnamneseData>({
    pet: petId,
    reason: "",
    clinicalHistory: {
      previousIllnesses: "",
      surgeries: "",
      allergies: "",
      currentMedications: "",
    },
    symptoms: {
      description: "",
      duration: "",
      intensity: "",
    },
    physicalExam: {
      temperature: "",
      weight: "",
      heartRate: "",
      respiratoryRate: "",
      generalCondition: "",
    },
    assessment: {
      diagnosis: "",
      differentialDiagnosis: "",
    },
    plan: {
      treatment: "",
      medications: "",
      recommendations: "",
      followUp: "",
    },
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (!clientId || !petId) return;

      try {
        setIsLoading(true);
        const [clientData, petData, anamneseData] = await Promise.all([
          getClientById(clientId),
          getPetById(petId),
          getLastAnamneseByPet(petId),
        ]);

        setClient(clientData);
        setPet(petData);
        setAnamnese(anamneseData);

        if (anamneseData) {
          setFormData({
            pet: petId,
            reason: anamneseData.reason || "",
            clinicalHistory: {
              previousIllnesses: anamneseData.clinicalHistory?.previousIllnesses || "",
              surgeries: anamneseData.clinicalHistory?.surgeries || "",
              allergies: anamneseData.clinicalHistory?.allergies || "",
              currentMedications: anamneseData.clinicalHistory?.currentMedications || "",
            },
            symptoms: {
              description: anamneseData.symptoms?.description || "",
              duration: anamneseData.symptoms?.duration || "",
              intensity: anamneseData.symptoms?.intensity || "",
            },
            physicalExam: {
              temperature: anamneseData.physicalExam?.temperature || "",
              weight: anamneseData.physicalExam?.weight || "",
              heartRate: anamneseData.physicalExam?.heartRate || "",
              respiratoryRate: anamneseData.physicalExam?.respiratoryRate || "",
              generalCondition: anamneseData.physicalExam?.generalCondition || "",
            },
            assessment: {
              diagnosis: anamneseData.assessment?.diagnosis || "",
              differentialDiagnosis: anamneseData.assessment?.differentialDiagnosis || "",
            },
            plan: {
              treatment: anamneseData.plan?.treatment || "",
              medications: anamneseData.plan?.medications || "",
              recommendations: anamneseData.plan?.recommendations || "",
              followUp: anamneseData.plan?.followUp || "",
            },
          });
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        toaster.create({
          title: "Erro ao carregar dados",
          description: "Não foi possível carregar as informações.",
          type: "error",
        });
        router.push(`/clients/${clientId}/pets`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [clientId, petId, router]);

  const handleBack = () => {
    router.push(`/clients/${clientId}/pets`);
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  const handleSave = async () => {
    if (!formData.reason.trim()) {
      toaster.create({
        title: "Campo obrigatório",
        description: "Por favor, preencha o motivo da consulta.",
        type: "warning",
      });
      return;
    }

    setIsSaving(true);
    try {
      await createAnamnese(formData);
      toaster.create({
        title: "Anamnese salva com sucesso!",
        type: "success",
      });
      router.push(`/clients/${clientId}/pets`);
    } catch (error: any) {
      toaster.create({
        title: "Erro ao salvar anamnese",
        description: error.response?.data?.message || "Tente novamente.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" color="teal.500" />
      </Center>
    );
  }

  if (!client || !pet) {
    return null;
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <DashboardHeader
        userName={vet?.name}
        userEmail={vet?.email}
        onLogout={handleLogout}
      />

      <Container maxW="7xl" mx="auto" px={6} py={6}>
        <VStack gap={6} align="stretch">
          {/* Header com botão voltar e salvar */}
          <HStack justify="space-between">
            <HStack>
              <IconButton
                size="sm"
                variant="ghost"
                aria-label="Voltar"
                onClick={handleBack}
              >
                <ArrowLeft size={20} />
              </IconButton>
              <Text fontSize="md" color="gray.600">
                Voltar para pets
              </Text>
            </HStack>
            <Button
              colorScheme="teal"
              size="md"
              onClick={handleSave}
              loading={isSaving}
              loadingText="Salvando..."
            >
              <Save size={18} style={{ marginRight: "8px" }} />
              Salvar Anamnese
            </Button>
          </HStack>

          {/* Informações do Cliente e Pet */}
          <Box
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor="gray.200"
            shadow="sm"
            p={6}
          >
            <VStack align="start" gap={1} mb={4}>
              <Text fontSize="lg" fontWeight="600" color="gray.900">
                Informações do Paciente
              </Text>
              <Text fontSize="sm" color="gray.600">
                Dados do tutor e pet (somente leitura)
              </Text>
            </VStack>
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              <Field.Root readOnly>
                <Field.Label fontWeight="600" color="gray.800" mb={2}>
                  Tutor
                </Field.Label>
                <Input
                  value={client.name}
                  disabled
                  bg="gray.50"
                  color="gray.900"
                  fontWeight="500"
                  _disabled={{ opacity: 1, cursor: "not-allowed" }}
                />
              </Field.Root>
              <Field.Root readOnly>
                <Field.Label fontWeight="600" color="gray.800" mb={2}>
                  Telefone
                </Field.Label>
                <Input
                  value={client.phone}
                  disabled
                  bg="gray.50"
                  color="gray.900"
                  fontWeight="500"
                  _disabled={{ opacity: 1, cursor: "not-allowed" }}
                />
              </Field.Root>
              <Field.Root readOnly>
                <Field.Label fontWeight="600" color="gray.800" mb={2}>
                  Pet
                </Field.Label>
                <Input
                  value={pet.name}
                  disabled
                  bg="gray.50"
                  color="gray.900"
                  fontWeight="500"
                  _disabled={{ opacity: 1, cursor: "not-allowed" }}
                />
              </Field.Root>
              <Field.Root readOnly>
                <Field.Label fontWeight="600" color="gray.800" mb={2}>
                  Espécie
                </Field.Label>
                <Input
                  value={pet.species}
                  disabled
                  bg="gray.50"
                  color="gray.900"
                  fontWeight="500"
                  _disabled={{ opacity: 1, cursor: "not-allowed" }}
                />
              </Field.Root>
            </Grid>
          </Box>

          {/* Formulário de Anamnese */}
          <Box
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor="gray.200"
            shadow="sm"
            p={6}
          >
            <VStack gap={6} align="stretch">
              {/* Motivo da Consulta */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Motivo da Consulta
                </Text>
                <Field.Root required>
                  <Field.Label fontWeight="600" color="gray.800" mb={2}>
                    Motivo *
                  </Field.Label>
                  <Textarea
                    placeholder="Descreva o motivo da consulta..."
                    value={formData.reason}
                    onChange={(e) =>
                      setFormData({ ...formData, reason: e.target.value })
                    }
                    rows={3}
                    color="gray.900"
                    _placeholder={{ color: "gray.400" }}
                  />
                </Field.Root>
              </Box>

              {/* Histórico Clínico */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Histórico Clínico
                </Text>
                <VStack gap={4} align="stretch">
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Doenças Anteriores
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva doenças anteriores..."
                      value={formData.clinicalHistory?.previousIllnesses || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          clinicalHistory: {
                            ...formData.clinicalHistory,
                            previousIllnesses: e.target.value,
                          },
                        })
                      }
                      rows={2}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Cirurgias
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva cirurgias realizadas..."
                      value={formData.clinicalHistory?.surgeries || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          clinicalHistory: {
                            ...formData.clinicalHistory,
                            surgeries: e.target.value,
                          },
                        })
                      }
                      rows={2}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Alergias
                      </Field.Label>
                      <Input
                        placeholder="Ex: penicilina, dipirona..."
                        value={formData.clinicalHistory?.allergies || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            clinicalHistory: {
                              ...formData.clinicalHistory,
                              allergies: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Medicamentos Atuais
                      </Field.Label>
                      <Input
                        placeholder="Ex: omeprazol, vitaminas..."
                        value={formData.clinicalHistory?.currentMedications || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            clinicalHistory: {
                              ...formData.clinicalHistory,
                              currentMedications: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                  </Grid>
                </VStack>
              </Box>

              {/* Sintomas */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Sintomas
                </Text>
                <VStack gap={4} align="stretch">
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Descrição dos Sintomas
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva os sintomas apresentados..."
                      value={formData.symptoms?.description || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          symptoms: {
                            ...formData.symptoms,
                            description: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Duração
                      </Field.Label>
                      <Input
                        placeholder="Ex: 3 dias, 1 semana..."
                        value={formData.symptoms?.duration || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            symptoms: {
                              ...formData.symptoms,
                              duration: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Intensidade
                      </Field.Label>
                      <Input
                        placeholder="Ex: leve, moderado, grave..."
                        value={formData.symptoms?.intensity || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            symptoms: {
                              ...formData.symptoms,
                              intensity: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                  </Grid>
                </VStack>
              </Box>

              {/* Exame Físico */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Exame Físico
                </Text>
                <VStack gap={4} align="stretch">
                  <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Temperatura (°C)
                      </Field.Label>
                      <Input
                        placeholder="Ex: 38.5"
                        value={formData.physicalExam?.temperature || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            physicalExam: {
                              ...formData.physicalExam,
                              temperature: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Peso (kg)
                      </Field.Label>
                      <Input
                        placeholder="Ex: 15.5"
                        value={formData.physicalExam?.weight || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            physicalExam: {
                              ...formData.physicalExam,
                              weight: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Frequência Cardíaca (bpm)
                      </Field.Label>
                      <Input
                        placeholder="Ex: 90"
                        value={formData.physicalExam?.heartRate || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            physicalExam: {
                              ...formData.physicalExam,
                              heartRate: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontWeight="600" color="gray.800" mb={2}>
                        Frequência Respiratória (rpm)
                      </Field.Label>
                      <Input
                        placeholder="Ex: 30"
                        value={formData.physicalExam?.respiratoryRate || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            physicalExam: {
                              ...formData.physicalExam,
                              respiratoryRate: e.target.value,
                            },
                          })
                        }
                        color="gray.900"
                        _placeholder={{ color: "gray.400" }}
                      />
                    </Field.Root>
                  </Grid>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Condição Geral
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva a condição geral do paciente..."
                      value={formData.physicalExam?.generalCondition || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          physicalExam: {
                            ...formData.physicalExam,
                            generalCondition: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                </VStack>
              </Box>

              {/* Avaliação */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Avaliação
                </Text>
                <VStack gap={4} align="stretch">
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Diagnóstico
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva o diagnóstico..."
                      value={formData.assessment?.diagnosis || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          assessment: {
                            ...formData.assessment,
                            diagnosis: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Diagnóstico Diferencial
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva possíveis diagnósticos alternativos..."
                      value={formData.assessment?.differentialDiagnosis || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          assessment: {
                            ...formData.assessment,
                            differentialDiagnosis: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                </VStack>
              </Box>

              {/* Plano de Tratamento */}
              <Box>
                <Text fontSize="lg" fontWeight="600" color="gray.900" mb={4}>
                  Plano de Tratamento
                </Text>
                <VStack gap={4} align="stretch">
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Tratamento
                    </Field.Label>
                    <Textarea
                      placeholder="Descreva o tratamento proposto..."
                      value={formData.plan?.treatment || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          plan: {
                            ...formData.plan,
                            treatment: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Medicamentos
                    </Field.Label>
                    <Textarea
                      placeholder="Liste os medicamentos prescritos..."
                      value={formData.plan?.medications || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          plan: {
                            ...formData.plan,
                            medications: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Recomendações
                    </Field.Label>
                    <Textarea
                      placeholder="Recomendações para o tutor..."
                      value={formData.plan?.recommendations || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          plan: {
                            ...formData.plan,
                            recommendations: e.target.value,
                          },
                        })
                      }
                      rows={3}
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label fontWeight="600" color="gray.800" mb={2}>
                      Retorno/Acompanhamento
                    </Field.Label>
                    <Input
                      placeholder="Ex: Retornar em 7 dias..."
                      value={formData.plan?.followUp || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          plan: {
                            ...formData.plan,
                            followUp: e.target.value,
                          },
                        })
                      }
                      color="gray.900"
                      _placeholder={{ color: "gray.400" }}
                    />
                  </Field.Root>
                </VStack>
              </Box>
            </VStack>
          </Box>

          {/* Botão de salvar fixo no final */}
          <HStack justify="flex-end" pb={4}>
            <Button variant="outline" onClick={handleBack} size="lg">
              Cancelar
            </Button>
            <Button
              colorScheme="teal"
              size="lg"
              onClick={handleSave}
              loading={isSaving}
              loadingText="Salvando..."
            >
              <Save size={18} style={{ marginRight: "8px" }} />
              Salvar Anamnese
            </Button>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}
