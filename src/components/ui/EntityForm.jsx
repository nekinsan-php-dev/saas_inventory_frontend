import React, { useRef, useState } from "react";

function EntityForm({
  fields = [],
  onSubmit,
  onCancel,
  initialValues = {},
  columns = "auto", // auto | 1 | 2
}) {
  const formRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(
    initialValues?.image || null
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    onSubmit?.(data);

    formRef.current.reset();
    setImagePreview(null);
  };
  

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  // Layout logic
  const gridCols =
    columns === "auto"
      ? fields.length > 6
        ? "sm:grid-cols-2"
        : "sm:grid-cols-1"
      : columns === 2
      ? "sm:grid-cols-2"
      : "sm:grid-cols-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className={`grid grid-cols-1 ${gridCols} gap-5`}>
        {fields.map((field) => {
          const CustomComponent = field.component || null;

          return (
            <div key={field.name}>
              {field.label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  {field.label}
                </label>
              )}

              {CustomComponent ? (
                <CustomComponent
                  name={field.name}
                  defaultValue={initialValues?.[field.name] || ""}
                />
              ) : field.type === "select" ? (
                <select
                  name={field.name}
                  defaultValue={initialValues?.[field.name] || ""}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  rows="3"
                  defaultValue={initialValues?.[field.name] || ""}
                  placeholder={field.placeholder}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              ) : field.type === "file" ? (
                <>
                  <input
                    type="file"
                    name={field.name}
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full text-sm text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                  />
                  {imagePreview && (
                    <div className="mt-3">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-28 w-28 object-cover rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm"
                      />
                    </div>
                  )}
                </>
              ) : (
                <input
                  type={field.type || "text"}
                  name={field.name}
                  defaultValue={initialValues?.[field.name] || ""}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end gap-3 border-t border-gray-200 dark:border-gray-700 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
        >
          Save
        </button>
      </div>
    </form>
  );
}

export default EntityForm;
