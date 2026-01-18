"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Spinner, Center } from "@chakra-ui/react";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    console.log("[Home] useEffect disparado", { isLoading, isAuthenticated });
    if (!isLoading) {
      if (isAuthenticated) {
        console.log("[Home] Autenticado, redirecionando para dashboard");
        router.replace("/dashboard");
      } else {
        console.log("[Home] Não autenticado, redirecionando para login");
        router.replace("/login");
      }
    }
  }, [isAuthenticated, isLoading, router]);

  return (
    <Center minH="100vh">
      <Spinner size="xl" color="teal.500" />
    </Center>
  );
}
