import React, { useState } from "react";
import Drawer from "./Drawer";
import Table from "./Table";
import EntityForm from "./EntityForm";
import { Plus } from "lucide-react";

function EntityList({
  title,
  fields,
  columns,
  initialData = [],
  onAdd,
  onEdit,
  onDelete,
  onSubmit,
  editingItem,
  drawerOpen,
  setDrawerOpen,
  loading,
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {title}
              </h1>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Manage and organize your {title.toLowerCase()}
              </p>
            </div>
            <button
              onClick={onAdd}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5" />
              Add {title}
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading...</div>
          ) : (
            <Table columns={columns} data={initialData} onEdit={onEdit} onDelete={onDelete} />
          )}
        </div>
      </div>

      <Drawer
  isOpen={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  title={editingItem ? `Edit ${title}` : `Add ${title}`}
  size="md"
>
  <EntityForm
    key={editingItem ? editingItem.id : "new"} // ✅ forces re-mount and reset
    fields={fields}
    initialValues={editingItem}
    onSubmit={onSubmit}
    onCancel={() => setDrawerOpen(false)}
  />
</Drawer>
    </div>
  );
}


export default EntityList;
