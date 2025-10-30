import api from "../api/axios";


export const UnitService = {
  getAll: async () => {
    const { data } = await api.get("/units");
    console.log(data);
    
    return data;
  },

  create: async (payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post("/units", formData);
    return data.category;
  },

  update: async (id, payload) => {
    const formData = new FormData();
    for (const key in payload) {
      if (payload[key]) formData.append(key, payload[key]);
    }
    const { data } = await api.post(`/units/${id}?_method=PUT`, formData);
    return data.category;
  },

  delete: async (id) => {
    await api.delete(`/units/${id}`);
    return true;
  },
};