import React from "react";
import EntityList from "../../components/ui/EntityList";

function SupplierList() {
  const fields = [
    {
      name: "name",
      label: "Supplier Name",
      type: "text",
      placeholder: "Enter supplier name",
      required: true,
    },
    {
      name: "company",
      label: "Company Name",
      type: "text",
      placeholder: "Enter company name",
    },
    {
      name: "contact_person",
      label: "Contact Person",
      type: "text",
      placeholder: "Enter contact person name",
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
      placeholder: "Enter supplier email",
    },
    {
      name: "address",
      label: "Address",
      type: "textarea",
      placeholder: "Enter supplier address",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Additional remarks",
    },
  ];

  const columns = [
    { key: "name", label: "Supplier Name" },
    { key: "company", label: "Company" },
    { key: "contact_person", label: "Contact Person" },
    { key: "contact_number", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "address", label: "Address" },
  ];

  const initialData = [
    {
      id: 1,
      name: "Rajesh Traders",
      company: "Rajesh Electronics",
      contact_person: "Rajesh Kumar",
      contact_number: "9876543210",
      email: "rajesh@traders.com",
      address: "Delhi Industrial Area, Delhi",
    },
    {
      id: 2,
      name: "Amit Suppliers",
      company: "Amit Enterprises",
      contact_person: "Amit Sharma",
      contact_number: "9123456780",
      email: "amit@suppliers.com",
      address: "Noida Sector 63, Uttar Pradesh",
    },
  ];

  return (
    <EntityList
      title="Suppliers"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default SupplierList;
