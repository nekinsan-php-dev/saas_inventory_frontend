import React, { useEffect, useState } from "react";
import { useCategories } from "../../hooks/useCategories";

export default function CategorySelect({ name, defaultValue = "", onChange }) {
  const { data: categories = [], isLoading, isError } = useCategories(["categories-dropdown"]);
  const [selected, setSelected] = useState(defaultValue || "");

  useEffect(() => {
    // ✅ Sync when form opens in edit mode
    setSelected(defaultValue || "");
  }, [defaultValue]);

  const handleChange = (e) => {
    setSelected(e.target.value);
    onChange?.(e); // propagate if parent wants
  };

  if (isLoading) {
    return (
      <select
        disabled
        className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-gray-500"
      >
        <option>Loading categories...</option>
      </select>
    );
  }

  if (isError) {
    return (
      <select
        disabled
        className="w-full border border-red-300 rounded-lg px-3 py-2 bg-red-50 text-red-600"
      >
        <option>Failed to load categories</option>
      </select>
    );
  }

  return (
    <select
      name={name}
      value={selected}
      onChange={handleChange}
      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
    >
      <option value="">None</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.name}
        </option>
      ))}
    </select>
  );
}