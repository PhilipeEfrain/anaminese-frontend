import { Box, VStack, Heading, Text } from "@chakra-ui/react";

interface StatCardProps {
  label: string;
  value: number;
  color: string;
}

/**
 * Componente de card de estatística
 * Princípio: Single Responsibility - Responsável apenas por exibir uma estatística
 */
export function StatCard({ label, value, color }: StatCardProps) {
  return (
    <Box
      bg="white"
      p={{ base: 5, md: 6 }}
      borderRadius="xl"
      border="1px"
      borderColor="gray.200"
      shadow="sm"
    >
      <VStack align="start" gap={2}>
        <Text fontSize="sm" color="gray.600" fontWeight="medium">
          {label}
        </Text>
        <Heading size={{ base: "xl", md: "2xl" }} color={color}>
          {value}
        </Heading>
      </VStack>
    </Box>
  );
}
