import api from "../api/axios";


export const CategoriesService = {
  getAll: async () => {
    const { data } = await api.get("/categories");
    console.log(data);
    
    return data;
  },

  create: async (payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post("/categories", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.category;
  },

  update: async (id, payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post(`/categories/${id}?_method=PUT`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.category;
  },

  delete: async (id) => {
    await api.delete(`/categories/${id}`);
    return true;
  },
};