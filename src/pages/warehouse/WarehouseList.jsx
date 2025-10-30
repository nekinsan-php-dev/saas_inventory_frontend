import React from "react";
import EntityList from "../../components/ui/EntityList";

function WarehouseList() {
  const fields = [
    {
      name: "name",
      label: "Warehouse Name",
      type: "text",
      placeholder: "Enter warehouse name",
      required: true,
    },
    {
      name: "code",
      label: "Warehouse Code",
      type: "text",
      placeholder: "Enter short code (e.g. WH-001)",
    },
    {
      name: "location",
      label: "Location",
      type: "text",
      placeholder: "Enter warehouse address or area",
    },
    {
      name: "contact_person",
      label: "Contact Person",
      type: "text",
      placeholder: "Warehouse incharge name",
    },
    {
      name: "contact_number",
      label: "Contact Number",
      type: "text",
      placeholder: "Enter phone number",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter warehouse email",
    },
    {
      name: "is_default",
      label: "Default Warehouse",
      type: "checkbox",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Add any extra details or remarks",
    },
  ];

  const columns = [
    { key: "name", label: "Warehouse Name" },
    { key: "code", label: "Code" },
    { key: "location", label: "Location" },
    { key: "contact_person", label: "Manager" },
    { key: "contact_number", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "is_default", label: "Default" },
  ];

  const initialData = [
    {
      id: 1,
      name: "Main Warehouse",
      code: "WH-001",
      location: "Delhi Industrial Area",
      contact_person: "Ravi Kumar",
      contact_number: "9876543210",
      email: "warehouse@company.com",
      is_default: true,
    },
    {
      id: 2,
      name: "Branch Warehouse",
      code: "WH-002",
      location: "Noida Sector 63",
      contact_person: "Amit Sharma",
      contact_number: "9123456780",
      email: "branch@company.com",
      is_default: false,
    },
  ];

  return (
    <EntityList
      title="Warehouses"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default WarehouseList;
