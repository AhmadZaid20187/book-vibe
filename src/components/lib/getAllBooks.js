export async function getAllBooks() {
  const res = await fetch(
    "https://raw.githubusercontent.com/AhmadZaid20187/book-vibe/main/public/data/booksData.json",
  );

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  const books = await res.json();
  return books;
}

export async function getBookById(id) {
  const books = await getAllBooks();
  return books.find((book) => book.bookId === Number(id));
}