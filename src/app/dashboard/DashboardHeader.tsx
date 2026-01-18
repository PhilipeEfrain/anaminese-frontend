import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";

interface DashboardHeaderProps {
  userName?: string;
  userEmail?: string;
  onLogout: () => void;
}

/**
 * Componente de header do dashboard
 * Princípio: Single Responsibility - Responsável apenas pelo header
 */
export function DashboardHeader({
  userName,
  userEmail,
  onLogout,
}: DashboardHeaderProps) {
  return (
    <Box bg="white" borderBottom="1px" borderColor="gray.200" shadow="sm">
      <Container
        maxW="7xl"
        mx="auto"
        px={{ base: 4, md: 8, lg: 6 }}
        py={{ base: 3, md: 4 }}
      >
        <HStack justify="space-between" align="center" gap={3}>
          <VStack align="start" gap={0.5} flex="1" minW="0">
            <Heading
              size={{ base: "lg", md: "xl" }}
              color="teal.600"
              lineClamp={1}
            >
              Sistema Veterinário
            </Heading>
            <Text
              color="gray.600"
              fontSize={{ base: "xs", md: "sm" }}
              lineClamp={1}
            >
              Olá, {userName || userEmail}
            </Text>
          </VStack>
          <Button
            onClick={onLogout}
            colorScheme="red"
            variant="ghost"
            size={{ base: "xs", md: "sm" }}
            px={{ base: 3, md: 4 }}
            flexShrink={0}
          >
            Sair
          </Button>
        </HStack>
      </Container>
    </Box>
  );
}
