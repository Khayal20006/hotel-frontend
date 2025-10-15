import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // ✅ Burada artıq /hotel yoxdur
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Hər sorğuya token əlavə olunur
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Token müddəti bitəndə refresh token ilə yenilənir
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        logoutAndRedirect();
        return Promise.reject(error);
      }

      try {
        const res = await axios.post(
          "http://localhost:8080/api/auth/refresh-token",
          null,
          { params: { refreshToken } }
        );

        const { accessToken, refreshToken: newRefreshToken } = res.data;

        localStorage.setItem("accessToken", accessToken);
        if (newRefreshToken) {
          localStorage.setItem("refreshToken", newRefreshToken);
        }

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (err) {
        logoutAndRedirect();
        return Promise.reject(err);
      }
    }

    if (error.response?.status === 403) {
      alert("🚫 Bu əməliyyatı yerinə yetirmək üçün icazəniz yoxdur!");
    }

    return Promise.reject(error);
  }
);

function logoutAndRedirect() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  window.location.href = "/login";
}

export default api;
