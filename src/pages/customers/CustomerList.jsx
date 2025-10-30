import React from "react";
import EntityList from "../../components/ui/EntityList";

function CustomerList() {
  const fields = [
    {
      name: "name",
      label: "Customer Name",
      type: "text",
      placeholder: "Enter customer name",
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
      placeholder: "Enter customer email",
    },
    {
      name: "billing_address",
      label: "Billing Address",
      type: "textarea",
      placeholder: "Enter billing address",
    },
    {
      name: "shipping_address",
      label: "Shipping Address",
      type: "textarea",
      placeholder: "Enter shipping address",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Additional remarks",
    },
  ];

  const columns = [
    { key: "name", label: "Customer Name" },
    { key: "company", label: "Company" },
    { key: "contact_person", label: "Contact Person" },
    { key: "contact_number", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "billing_address", label: "Billing Address" },
    { key: "shipping_address", label: "Shipping Address" },
  ];

  const initialData = [
    {
      id: 1,
      name: "Rahul Verma",
      company: "Verma Enterprises",
      contact_person: "Rahul Verma",
      contact_number: "9876543210",
      email: "rahul@verma.com",
      billing_address: "Delhi Industrial Area, Delhi",
      shipping_address: "Delhi Industrial Area, Delhi",
    },
    {
      id: 2,
      name: "Priya Sharma",
      company: "Sharma Traders",
      contact_person: "Priya Sharma",
      contact_number: "9123456780",
      email: "priya@sharma.com",
      billing_address: "Noida Sector 63, Uttar Pradesh",
      shipping_address: "Noida Sector 63, Uttar Pradesh",
    },
  ];

  return (
    <EntityList
      title="Customers"
      fields={fields}
      columns={columns}
      initialData={initialData}
    />
  );
}

export default CustomerList;
