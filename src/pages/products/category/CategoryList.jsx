import React, { useState } from "react";
import EntityList from "../../../components/ui/EntityList";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CategoriesService } from "../../../services/categoriesService";
import { useCategories } from "../../../hooks/useCategories";
import CategorySelect from "../../../components/common/CategorySelect";

function CategoryList() {
  const queryClient = useQueryClient();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // ✅ Fetch categories via custom hook
  const { data: categories = [], isLoading } = useCategories(["categories"]);

  const categoryFields = [
    { name: "name", label: "Category Name", type: "text", required: true },
    {
      name: "parent_id",
      label: "Parent Category",
      component: CategorySelect, // use reusable component
    },
    { name: "image", label: "Category Image", type: "file" },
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

  // ✅ Save (Create/Update)
  const saveCategory = useMutation({
    mutationFn: async (values) => {
      if (editingItem) {
        return CategoriesService.update(editingItem.id, values);
      } else {
        return CategoriesService.create(values);
      }
    },
    onSuccess: () => {
      toast.success("Category saved successfully");
      queryClient.invalidateQueries(["categories"]);
      setDrawerOpen(false);
      setEditingItem(null);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });

  // ✅ Delete
  const deleteCategory = useMutation({
    mutationFn: CategoriesService.delete,
    onSuccess: () => {
      toast.success("Category deleted");
      queryClient.invalidateQueries(["categories"]);
    },
    onError: () => {
      toast.error("Failed to delete category");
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
    if (confirm(`Delete category "${item.name}"?`)) {
      deleteCategory.mutate(item.id);
    }
  };

  const handleSubmit = (formData) => {
    saveCategory.mutate(formData);
  };

  return (
    <EntityList
      title="Category"
      fields={categoryFields}
      columns={columns}
      initialData={categories}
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

export default CategoryList;