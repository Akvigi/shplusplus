const wantBook = document.getElementById("want-book");
const contacts = document.getElementById("contacts");

wantBook.addEventListener("click", async () => {
  contacts.showModal();

  const { bookId } = wantBook.dataset;
  try {
    const response = await fetch(
      `/api/v1/books/${encodeURIComponent(bookId)}/click`,
      {
        method: "POST",
      },
    );
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (error) {
    console.warn("Не удалось зарегистрировать клик по книге", error);
  }
});
