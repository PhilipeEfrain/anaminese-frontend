"use client";

import React, { ReactNode } from "react";
import {
  Box,
  Table,
  Spinner,
  Text,
  VStack,
  Center,
  Heading,
  Button,
  HStack,
} from "@chakra-ui/react";

export interface ColumnDef<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  align?: "start" | "center" | "end";
  width?: string;
}

export interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading?: boolean;
  emptyState?: {
    icon?: string;
    title: string;
    description: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  };
  renderMobileCard?: (item: T) => ReactNode;
  getRowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({
  columns,
  data,
  isLoading = false,
  emptyState,
  renderMobileCard,
  getRowKey,
  onRowClick,
}: DataTableProps<T>) {
  // Loading state
  if (isLoading) {
    return (
      <Center py={{ base: 12, md: 20 }}>
        <VStack gap={4}>
          <Spinner size="xl" color="teal.500" />
          <Text color="gray.600" fontSize="sm">
            Carregando dados...
          </Text>
        </VStack>
      </Center>
    );
  }

  // Empty state
  if (data.length === 0 && emptyState) {
    return (
      <Center py={{ base: 12, md: 20 }}>
        <VStack gap={4} maxW="md" px={4}>
          {emptyState.icon && (
            <Box fontSize={{ base: "4xl", md: "5xl" }}>{emptyState.icon}</Box>
          )}
          <VStack gap={2}>
            <Heading
              size={{ base: "md", md: "lg" }}
              color="gray.700"
              textAlign="center"
            >
              {emptyState.title}
            </Heading>
            <Text color="gray.600" textAlign="center" fontSize="sm">
              {emptyState.description}
            </Text>
          </VStack>
          {emptyState.action && (
            <Button
              colorScheme="teal"
              size={{ base: "md", md: "lg" }}
              mt={2}
              px={{ base: 6, md: 8 }}
              py={{ base: 6, md: 7 }}
              width={{ base: "full", sm: "auto" }}
              onClick={emptyState.action.onClick}
            >
              {emptyState.action.label}
            </Button>
          )}
        </VStack>
      </Center>
    );
  }

  return (
    <>
      {/* Mobile Cards */}
      {renderMobileCard && (
        <VStack gap={3} px={4} pb={4} display={{ base: "flex", md: "none" }}>
          {data.map((item) => (
            <Box
              key={getRowKey(item)}
              w="full"
              onClick={() => onRowClick?.(item)}
              cursor={onRowClick ? "pointer" : "default"}
            >
              {renderMobileCard(item)}
            </Box>
          ))}
        </VStack>
      )}

      {/* Desktop Table */}
      <Box display={{ base: "none", md: "block" }}>
        <Table.Root variant="outline" size="md">
          <Table.Header>
            <Table.Row bg="gray.50">
              {columns.map((column) => (
                <Table.ColumnHeader
                  key={column.key}
                  fontWeight="600"
                  fontSize="sm"
                  color="gray.900"
                  py={4}
                  px={6}
                  textAlign={column.align || "start"}
                  width={column.width}
                >
                  {column.header}
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {data.map((item) => (
              <Table.Row
                key={getRowKey(item)}
                _hover={{ bg: "gray.50" }}
                transition="background 0.2s"
                cursor={onRowClick ? "pointer" : "default"}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column) => (
                  <Table.Cell
                    key={column.key}
                    py={4}
                    px={6}
                    textAlign={column.align || "start"}
                  >
                    {column.render
                      ? column.render(item)
                      : (item as any)[column.key]}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>
    </>
  );
}
