import React from "react";
import EntityList from "../../components/ui/EntityList";

function PurchaseList() {
  const fields = [
    {
      name: "purchase_number",
      label: "Purchase Number",
      type: "text",
      placeholder: "Enter purchase number",
      required: true,
    },
    {
      name: "supplier",
      label: "Supplier",
      type: "select",
      options: [
        { value: "supplier1", label: "Supplier 1" },
        { value: "supplier2", label: "Supplier 2" },
      ],
      required: true,
    },
    {
      name: "purchase_date",
      label: "Purchase Date",
      type: "date",
      required: true,
    },
    {
      name: "product",
      label: "Product",
      type: "select",
      options: [
        { value: "product1", label: "Product 1" },
        { value: "product2", label: "Product 2" },
      ],
      required: true,
    },
    {
      name: "quantity",
      label: "Quantity",
      type: "number",
      placeholder: "Enter quantity",
      required: true,
    },
    {
      name: "unit_price",
      label: "Unit Price",
      type: "number",
      placeholder: "Enter unit price",
      required: true,
    },
    {
      name: "total_price",
      label: "Total Price",
      type: "number",
      placeholder: "Calculated automatically",
      required: true,
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Additional remarks",
    },
  ];

  const columns = [
    { key: "purchase_number", label: "Purchase #" },
    { key: "supplier", label: "Supplier" },
    { key: "purchase_date", label: "Date" },
    { key: "product", label: "Product" },
    { key: "quantity", label: "Qty" },
    { key: "unit_price", label: "Unit Price" },
    { key: "total_price", label: "Total Price" },
  ];

  const initialData = [
    {
      id: 1,
      purchase_number: "PUR-001",
      supplier: "Supplier 1",
      purchase_date: "2025-10-25",
      product: "Product 1",
      quantity: 10,
      unit_price: 500,
      total_price: 5000,
    },
    {
      id: 2,
      purchase_number: "PUR-002",
      supplier: "Supplier 2",
      purchase_date: "2025-10-24",
      product: "Product 2",
      quantity: 5,
      unit_price: 1200,
      total_price: 6000,
    },
  ];

  return (
    <EntityList
      title="Purchases"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default PurchaseList;
