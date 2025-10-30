import React from "react";
import EntityList from "../../components/ui/EntityList";

function ProductVariants() {
  const fields = [
    {
      name: "product",
      label: "Product",
      type: "select",
      options: [
        { value: "iphone15", label: "iPhone 15" },
        { value: "samsungS24", label: "Samsung S24" },
        { value: "tshirt001", label: "T-Shirt" },
      ],
      required: true,
    },
    { name: "variant_name", label: "Variant Name", type: "text", required: true },
    {
      name: "sku",
      label: "SKU Code",
      type: "text",
    },
    {
      name: "attributes",
      label: "Attributes (e.g., Color / Size)",
      type: "textarea",
      placeholder: "Red / XL",
    },
    { name: "purchase_price", label: "Purchase Price", type: "number" },
    { name: "sale_price", label: "Sale Price", type: "number" },
    { name: "stock", label: "Stock Quantity", type: "number" },
    { name: "barcode", label: "Barcode", type: "text" },
    { name: "image", label: "Variant Image", type: "file" },
  ];

  const columns = [
    { key: "product", label: "Product" },
    { key: "variant_name", label: "Variant" },
    { key: "sku", label: "SKU" },
    { key: "attributes", label: "Attributes" },
    { key: "purchase_price", label: "Purchase Price" },
    { key: "sale_price", label: "Sale Price" },
    { key: "stock", label: "Stock" },
  ];

  const initialData = [
    {
      id: 1,
      product: "iPhone 15",
      variant_name: "128GB / Blue",
      sku: "IP15-128BL",
      attributes: "Color: Blue, Storage: 128GB",
      purchase_price: 60000,
      sale_price: 74999,
      stock: 10,
    },
    {
      id: 2,
      product: "T-Shirt",
      variant_name: "XL / Black",
      sku: "TSHIRT-BLK-XL",
      attributes: "Color: Black, Size: XL",
      purchase_price: 300,
      sale_price: 499,
      stock: 40,
    },
  ];

  return (
    <EntityList
      title="Product Variants"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default ProductVariants;
