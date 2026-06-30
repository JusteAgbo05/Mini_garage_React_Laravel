import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const login = (credentials) => api.post("/login", credentials);
export const logout = () => api.post("/logout");
export const getMe = () => api.get("/me");

export const getVehicules = () => api.get("/vehicules");
export const getVehicule = (id) => api.get(`/vehicules/${id}`);

export const getReparations = () => api.get("/reparations");
export const getTechniciens = () => api.get("/techniciens");

export default api;