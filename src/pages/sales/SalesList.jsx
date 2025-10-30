import React from "react";
import EntityList from "../../components/ui/EntityList";

function SalesList() {
  const fields = [
    {
      name: "invoice_number",
      label: "Invoice Number",
      type: "text",
      placeholder: "Enter invoice number",
      required: true,
    },
    {
      name: "customer",
      label: "Customer",
      type: "select",
      options: [
        { value: "customer1", label: "Customer 1" },
        { value: "customer2", label: "Customer 2" },
      ],
      required: true,
    },
    {
      name: "sale_date",
      label: "Sale Date",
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
    { key: "invoice_number", label: "Invoice #" },
    { key: "customer", label: "Customer" },
    { key: "sale_date", label: "Date" },
    { key: "product", label: "Product" },
    { key: "quantity", label: "Qty" },
    { key: "unit_price", label: "Unit Price" },
    { key: "total_price", label: "Total Price" },
  ];

  const initialData = [
    {
      id: 1,
      invoice_number: "INV-001",
      customer: "Customer 1",
      sale_date: "2025-10-25",
      product: "Product 1",
      quantity: 3,
      unit_price: 1200,
      total_price: 3600,
    },
    {
      id: 2,
      invoice_number: "INV-002",
      customer: "Customer 2",
      sale_date: "2025-10-24",
      product: "Product 2",
      quantity: 5,
      unit_price: 800,
      total_price: 4000,
    },
  ];

  return (
    <EntityList
      title="Sales"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default SalesList;
