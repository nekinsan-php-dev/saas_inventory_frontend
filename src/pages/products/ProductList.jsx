import React from "react";
import EntityList from "../../components/ui/EntityList";

function ProductList() {
  const fields = [
    { name: "name", label: "Product Name", type: "text", required: true },
    { name: "sku", label: "SKU Code", type: "text" },
    {
      name: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "electronics", label: "Electronics" },
        { value: "clothing", label: "Clothing" },
        { value: "grocery", label: "Grocery" },
      ],
    },
    {
      name: "brand",
      label: "Brand",
      type: "select",
      options: [
        { value: "apple", label: "Apple" },
        { value: "samsung", label: "Samsung" },
      ],
    },
    {
      name: "unit",
      label: "Unit",
      type: "select",
      options: [
        { value: "pcs", label: "Pieces" },
        { value: "kg", label: "Kilogram" },
      ],
    },
    { name: "purchase_price", label: "Purchase Price", type: "number" },
    { name: "sale_price", label: "Sale Price", type: "number" },
    { name: "stock", label: "Stock", type: "number" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "image", label: "Product Image", type: "file" },
  ];

  const columns = [
    { key: "name", label: "Product Name" },
    { key: "sku", label: "SKU" },
    { key: "category", label: "Category" },
    { key: "brand", label: "Brand" },
    { key: "unit", label: "Unit" },
    { key: "purchase_price", label: "Purchase" },
    { key: "sale_price", label: "Sale" },
    { key: "stock", label: "Stock" },
  ];

  const initialData = [
    {
      id: 1,
      name: "iPhone 15",
      sku: "IP15-001",
      category: "electronics",
      brand: "apple",
      unit: "pcs",
      purchase_price: 60000,
      sale_price: 75000,
      stock: 10,
    },
  ];

  return (
    <EntityList
      title="Products"
      fields={fields}          // ✅ REQUIRED
      columns={columns}
      initialData={initialData}
    />
  );
}

export default ProductList;
