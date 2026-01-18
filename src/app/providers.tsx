"use client";

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ErrorProvider } from "@/contexts/ErrorContext";
import { Toaster } from "@chakra-ui/react";
import { toaster } from "@/lib/toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={defaultSystem}>
      <ErrorProvider>
        <AuthProvider>
          {children}
          <Toaster toaster={toaster}>
            {(toast) => (
              <div>
                {toast.title && <div>{toast.title}</div>}
                {toast.description && <div>{toast.description}</div>}
              </div>
            )}
          </Toaster>
        </AuthProvider>
      </ErrorProvider>
    </ChakraProvider>
  );
}
