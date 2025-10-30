import api from "../api/axios";


export const BrandService = {
  getAll: async () => {
    const { data } = await api.get("/brands");
    console.log(data);
    
    return data;
  },

  create: async (payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post("/brands", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.category;
  },

  update: async (id, payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post(`/brands/${id}?_method=PUT`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.category;
  },

  delete: async (id) => {
    await api.delete(`/brands/${id}`);
    return true;
  },
};