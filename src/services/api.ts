import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3080",
  headers: {
    "Content-Type": "application/json",
  },
});

// Função para mostrar erros (será configurada pelo ErrorContext)
let showErrorModal:
  | ((error: { message: string; status?: number; details?: string }) => void)
  | null = null;

export function setErrorHandler(handler: typeof showErrorModal) {
  showErrorModal = handler;
  console.log("[API] Error handler registrado:", !!handler);
}

// Interceptor para adicionar token nas requisições
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Mostrar modal de erro ANTES de qualquer outra lógica
    if (showErrorModal && typeof window !== "undefined") {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Erro desconhecido ao fazer requisição";

      const errorDetails =
        error.response?.data?.details ||
        (error.response?.data
          ? JSON.stringify(error.response.data)
          : undefined);

      console.log("[API] Mostrando modal de erro:", {
        message: errorMessage,
        status: error.response?.status,
        details: errorDetails,
      });

      showErrorModal({
        message: errorMessage,
        status: error.response?.status,
        details: errorDetails,
      });
    } else {
      console.log("[API] Modal não mostrado:", {
        hasHandler: !!showErrorModal,
        isWindow: typeof window !== "undefined",
      });
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (refreshToken) {
          const response = await axios.post(
            `${
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:3080"
            }/vet/refresh`,
            { refreshToken }
          );

          const { accessToken } = response.data;
          localStorage.setItem("accessToken", accessToken);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
