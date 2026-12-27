const filters = document.querySelector(".filters");
const params = new URLSearchParams(location.search);

for (const name of ["search", "year"]) {
  const field = filters.elements.namedItem(name);
  if (params.has(name)) {
    field.value = params.get(name);
  }
}

// Keep optional filters out of the GET query when their inputs are blank.
filters.addEventListener("formdata", ({ formData }) => {
  for (const name of ["search", "author", "year"]) {
    if (!formData.get(name)?.trim()) {
      formData.delete(name);
    }
  }
});
