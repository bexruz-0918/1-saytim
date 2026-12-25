
const bookContent = document.getElementById("book-content");

const params = new URLSearchParams(window.location.search);
const bookId = params.get("id") || "alisa";

function getCustomBooks() {
  try {
    return JSON.parse(localStorage.getItem("customBooks") || "[]");
  } catch {
    return [];
  }
}

const allBooks = [
  ...(typeof books !== "undefined" ? books : []),
  ...getCustomBooks()
];

const book = allBooks.find(item => String(item.id) === String(bookId));

function renderBook() {
  if (!bookContent) return;

  if (!book) {
    bookContent.innerHTML = `
      <h2>Kitob topilmadi</h2>
      <a href="books.html" class="btn">Kitoblarga qaytish</a>
    `;
    return;
  }

  const chapters = book.parts || [];

  const heading = document.createElement("div");
  heading.className = "reading-heading";

  const title = document.createElement("h1");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author || "";

  const count = document.createElement("p");
  count.textContent = chapters.length + " ta bob";

  heading.append(title, author, count);
  bookContent.innerHTML = "";
  bookContent.appendChild(heading);

  const container = document.createElement("div");
  container.id = "chapters-container";

  chapters.forEach((chapter, index) => {
    const article = document.createElement("article");
    article.className = "chapter-box";

    const button = document.createElement("button");
    button.className = "chapter-toggle";
    button.textContent = chapter.title || `${index + 1}-bob`;

    const body = document.createElement("div");
    body.className = "chapter-body";
    body.hidden = index !== 0;

    const content = document.createElement("p");
    content.className = "chapter-intro";
    content.textContent = chapter.content || "Bu bobda matn mavjud emas.";

    button.addEventListener("click", () => {
      body.hidden = !body.hidden;
    });

    body.appendChild(content);
    article.append(button, body);
    container.appendChild(article);
  });

  bookContent.appendChild(container);
}

renderBook();
