"use client";

import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  Stack,
  Text,
  Card,
  VStack,
  Field,
} from "@chakra-ui/react";
import { toaster } from "@/lib/toaster";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  // Redirecionar se já estiver autenticado
  useEffect(() => {
    console.log("[Login] Verificando autenticação", {
      authLoading,
      isAuthenticated,
    });
    if (!authLoading && isAuthenticated) {
      console.log("[Login] Redirecionando para dashboard");
      router.replace("/dashboard");
    }
  }, [isAuthenticated, authLoading, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    console.log("[Login] Iniciando submissão do formulário");

    try {
      await login({ email, password });
      console.log("[Login] Login concluído, redirecionando...");
      router.replace("/dashboard");
    } catch (error: any) {
      console.error("[Login] Erro no login:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      minH="100vh"
      bg="gray.50"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Container maxW="md">
        <Card.Root shadow="lg">
          <Card.Body p={8}>
            <VStack gap={6}>
              <Heading size="2xl" textAlign="center" color="teal.600">
                Anamnese Vet
              </Heading>
              <Text fontSize="lg" color="gray.600" textAlign="center">
                Sistema de Gerenciamento Veterinário
              </Text>

              <Box w="full">
                <form onSubmit={handleSubmit}>
                  <Stack gap={4}>
                    <Field.Root required>
                      <Field.Label htmlFor="email">E-mail</Field.Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        size="lg"
                      />
                    </Field.Root>

                    <Field.Root required>
                      <Field.Label htmlFor="password">Senha</Field.Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        size="lg"
                      />
                    </Field.Root>

                    <Button
                      type="submit"
                      colorScheme="teal"
                      size="lg"
                      w="full"
                      loading={isLoading}
                      mt={4}
                    >
                      Entrar
                    </Button>
                  </Stack>
                </form>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>
      </Container>
    </Box>
  );
}
