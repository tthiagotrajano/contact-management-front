import axios from "axios";

const api = axios.create({
  baseURL: "https://contact-management-api-ac2w.onrender.com",
// baseURL: "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
});

export const loginUser = async (email, password) => {
    const response = await api.post("/api/auth", { email, password });

    localStorage.setItem("jwtToken", response.data.token);

    return response;
};

export const getContacts = () => api.get("/api/contact").then(res => res.data);
export const addContact = (contact) => api.post("/api/contact", contact).then(res => res.data);
export const updateContact = (id, contact) => api.put(`/api/contact/${id}`, contact).then(res => res.data);
export const deleteContact = (id) => api.delete(`/api/contact/${id}`);

export const logout = () => {
  localStorage.removeItem("jwtToken");
  window.location.href = "/";
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwtToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error?.response?.data?.message || error?.message;
    if (msg && (msg.includes("You are not logged in. Please log in.") || msg.includes("The given id must not be null"))) {
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);
