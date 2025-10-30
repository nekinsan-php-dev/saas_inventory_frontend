import React, { useState } from "react";
import EntityList from "../../components/ui/EntityList";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/axios";

import { toast } from "sonner";

function UnitList() {
  const queryClient = useQueryClient();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // ============================
  // 📦 Fetch Units
  // ============================
  const { data: units = [], isLoading } = useQuery({
    queryKey: ["units"],
    queryFn: async () => {
      const res = await api.get("/units");
      return res.data.data || res.data;
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to load units.");
    },
  });

  // ============================
  // ✳️ Create / Update Unit
  // ============================
  const mutation = useMutation({
    mutationFn: async (payload) => {
      if (payload.id) {
        return await api.put(`/units/${payload.id}`, payload);
      } else {
        return await api.post("/units", payload);
      }
    },
    onSuccess: (_, payload) => {
      queryClient.invalidateQueries(["units"]);
      toast.success(
        payload.id
          ? "Unit updated successfully ✅"
          : "Unit created successfully 🎉"
      );
      setDrawerOpen(false);
      setEditingItem(null);
    },
    onError: (error) => {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.name?.[0] ||
        "Something went wrong!";
      toast.error(message);
    },
  });

  // ============================
  // ❌ Delete Unit
  // ============================
  const deleteMutation = useMutation({
    mutationFn: async (id) => await api.delete(`/units/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["units"]);
      toast.success("Unit deleted successfully 🗑️");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete unit.");
    },
  });

  // ============================
  // Handlers
  // ============================
  const handleAdd = () => {
    setEditingItem(null);
    setDrawerOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setDrawerOpen(true);
  };

  const handleDelete = (item) => {
    if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
      deleteMutation.mutate(item.id);
    }
  };

  const handleSubmit = (formData) => {
    if (editingItem) {
      mutation.mutate({ ...formData, id: editingItem.id });
    } else {
      mutation.mutate(formData);
    }
  };

  // ============================
  // UI Config
  // ============================
  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "symbol", label: "Symbol" },
  ];

  const fields = [
    { name: "name", label: "Unit Name", type: "text", placeholder: "Enter unit name" },
    { name: "symbol", label: "Symbol", type: "text", placeholder: "Enter unit symbol" },
  ];

  return (
    <EntityList
      title="Units"
      fields={fields}
      columns={columns}
      initialData={units}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onSubmit={handleSubmit}
      editingItem={editingItem}
      drawerOpen={drawerOpen}
      setDrawerOpen={setDrawerOpen}
      loading={isLoading}
    />
  );
}

export default UnitList;