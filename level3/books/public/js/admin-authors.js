const fields = document.querySelector("#author-fields");
const inputs = fields.querySelectorAll("input");

function normalizeName(name) {
  return name.trim().replace(/\s+/g, " ");
}

fields.addEventListener("input", () => {
  const names = new Set();
  for (const input of inputs) {
    const name = normalizeName(input.value).toLowerCase();
    input.setCustomValidity(names.has(name) ? "Этот автор уже добавлен" : "");
    if (name) names.add(name);
  }
});

fields.closest("form").addEventListener("formdata", ({ formData }) => {
  formData.delete("authors[]");
  for (const input of inputs) {
    const name = normalizeName(input.value);
    if (name) formData.append("authors[]", name);
  }
});
