
export function getAllBooks() {

  return fetch(
    "https://raw.githubusercontent.com/AhmadZaid20187/book-vibe/main/public/data/booksData.json",
  ).then((res) => {
    if (!res.ok) {
      throw new Error("Failed to fetch books");
    }

    return res.json();
  });
}

export function getBookById(id) {
  return getAllBooks().then((books) =>
    books.find((book) => book.bookId === Number(id)),
  );
}