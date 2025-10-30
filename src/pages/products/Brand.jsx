import React, { useState } from "react";
import EntityList from "../../components/ui/EntityList";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { BrandService } from "../../services/brandService";

function BrandList() {
  const queryClient = useQueryClient();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // ✅ Fetch brands
  const { data: brands = [], isLoading } = useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      const data = await BrandService.getAll();
      return data || [];
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const brandFields = [
    { name: "name", label: "Brand Name", type: "text", required: true },
    { name: "image", label: "Brand Image", type: "file" },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Write a short description...",
    },
  ];

  const columns = [
    { key: "name", label: "Name" },
    { key: "description", label: "Description" },
    { key: "image", label: "Image" },
  ];

  // ✅ Save (Create / Update)
  const saveBrand = useMutation({
    mutationFn: async (values) => {
      if (editingItem) {
        return BrandService.update(editingItem.id, values);
      } else {
        return BrandService.create(values);
      }
    },
    onSuccess: () => {
      toast.success("Brand saved successfully");
      queryClient.invalidateQueries(["brands"]);
      setDrawerOpen(false);
      setEditingItem(null);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });

  // ✅ Delete
  const deleteBrand = useMutation({
    mutationFn: BrandService.delete,
    onSuccess: () => {
      toast.success("Brand deleted");
      queryClient.invalidateQueries(["brands"]);
    },
    onError: () => {
      toast.error("Failed to delete brand");
    },
  });

  // ✅ Handlers
  const handleAdd = () => {
    setEditingItem(null);
    setDrawerOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setDrawerOpen(true);
  };

  const handleDelete = (item) => {
    if (confirm(`Delete brand "${item.name}"?`)) {
      deleteBrand.mutate(item.id);
    }
  };

  const handleSubmit = (formData) => {
    saveBrand.mutate(formData);
  };

  return (
    <EntityList
      title="Brand"
      fields={brandFields}
      columns={columns}
      initialData={brands}
      loading={isLoading}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onSubmit={handleSubmit}
      editingItem={editingItem}
      drawerOpen={drawerOpen}
      setDrawerOpen={setDrawerOpen}
    />
  );
}

export default BrandList;
