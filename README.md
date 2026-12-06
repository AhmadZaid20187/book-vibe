# 📚 Book Vibe

**Book Vibe** is a book discovery and reading-list web app. Browse a collection of books, open any title for the full details, save it to your **Read** or **Wishlist** list, and see how many pages you have read in a chart.

Built with **Next.js (App Router)**, **React** and **Tailwind CSS** as a practice project.

> 🔗 **Live Demo:** _add your deployed link here_
> 💻 **Repository:** https://github.com/AhmadZaid20187/book-vibe

---

## 📸 Screenshots

| Home             | Book Details     |
| ---------------- | ---------------- |
| _add screenshot_ | _add screenshot_ |

| Listed Books     | Pages to Read    |
| ---------------- | ---------------- |
| _add screenshot_ | _add screenshot_ |

---

## ✨ Features

- **Home page** with a hero banner and a responsive grid of book cards (cover, tags, author, category, rating)
- **Book details page** (`/books/[bookId]`) with the review, tags, page count, publisher, year and rating
- **Read and Wishlist buttons** with toast messages. Duplicates are blocked, a book you have read cannot be wishlisted, and marking a book as read removes it from the wishlist
- **Listed Books page** with Read / Wishlist tabs, and sorting by rating, number of pages or publishing year
- **Pages to Read page** with a bar chart of the page counts of the books you have read
- **Persistent lists**: your Read and Wishlist books are saved in the browser's localStorage
- **Responsive design** with a mobile hamburger menu and an active-link highlight in the navbar
- **Custom 404 page** and a **loading screen**
- **Accessibility basics**: `aria-label`, `aria-expanded` and `role` attributes on interactive elements

---

## 🛠️ Tech Stack

| Area          | Tools                                                    |
| ------------- | -------------------------------------------------------- |
| Framework     | Next.js (App Router), React                              |
| Language      | JavaScript                                               |
| Styling       | Tailwind CSS, Google Fonts (Playfair Display, Work Sans) |
| Charts        | Recharts                                                 |
| Notifications | React Toastify                                           |
| Icons         | React Icons                                              |
| Data          | JSON file fetched from this repository                   |
| Storage       | Browser localStorage                                     |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.jsx              # Navbar + Footer around every page
│   ├── page.jsx                # Home
│   ├── loading.jsx             # Loading screen
│   ├── not-found.jsx           # Custom 404
│   ├── books/[bookId]/page.jsx # Book details (dynamic route)
│   ├── listed-books/page.jsx   # Read / Wishlist tabs
│   └── pages-to-read/page.jsx  # Pages chart
├── components/
│   ├── layout/                 # Navbar, NavLink, Footer
│   ├── home/                   # Banner, BooksSection
│   ├── books/                  # BookCard, BookTags, BookDetails, BookActions
│   ├── listed-books/           # ListedBooks, ListedBookCard, SortDropdown
│   ├── pages-to-read/          # PagesChart
│   └── ui/                     # EmptyState, ToastProvider
└── lib/
    ├── getBooks.js             # Fetch all books / one book by id
    └── localStorage.js         # Save and read the Read and Wishlist lists
```

---

## 🧠 What I Practiced

- Building pages with the **Next.js App Router**, including a **dynamic route** and `notFound()`
- Splitting **Server Components** (data fetching) from **Client Components** (localStorage, click handlers, charts)
- Fetching data and streaming it in with **Suspense** and `loading.jsx`
- Managing state and saving it with **localStorage**
- Responsive layouts and reusable components with **Tailwind CSS**
- Turning a design mockup into working UI

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/AhmadZaid20187/book-vibe.git

# 2. Go into the project folder
cd book-vibe

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

---

## 🔮 Future Improvements

- Remove a book from the Read or Wishlist lists
- Search and filter books by category or tag
- User accounts so the lists follow you across devices
- Real cart and checkout to make it a full book store

---

## 👤 Author

**Ahmad Zaid**

- GitHub: [@AhmadZaid20187](https://github.com/AhmadZaid20187)
- LinkedIn: [linkedin.com/in/zaid20187](https://linkedin.com/in/zaid20187)
