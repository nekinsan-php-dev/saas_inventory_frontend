export const handleError = (error, setErrors) => {
  if (error.response?.data?.errors) {
    setErrors(error.response.data.errors);
  } else if (error.response?.data?.message) {
    setErrors({ general: error.response.data.message });
  } else {
    setErrors({ general: "Unexpected error occurred. Please try again." });
  }
};
