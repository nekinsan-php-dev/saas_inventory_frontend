import api from "../api/axios";

const AuthService = {
  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },

  login: async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    return data;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  getUser: async () => {
    const { data } = await api.get("/auth/user");
    return data.user;
  },
};

export default AuthService;
