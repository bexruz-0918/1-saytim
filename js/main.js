/* =================================
   BOOK UNIVERSE - MAIN JAVASCRIPT
================================= */

// Barcha kitoblarni olish
function getAllBooks() {
  const customBooks = JSON.parse(
    localStorage.getItem("customBooks") || "[]"
  );

  return [...books, ...customBooks];
}

// Narxni ko‘rsatish
function formatPrice(price) {
  return Number(price) === 0
    ? "Bepul"
    : Number(price).toLocaleString("uz-UZ") + " so‘m";
}

// Sevimli kitoblar
function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

function isFavorite(id) {
  return getFavorites().some(item => String(item) === String(id));
}

function toggleFavorite(id) {
  let favorites = getFavorites();

  if (isFavorite(id)) {
    favorites = favorites.filter(item => String(item) !== String(id));
  } else {
    favorites.push(id);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  return isFavorite(id);
}

// Kitob kartochkasini yaratish
function createBookCard(book) {
  const card = document.createElement("div");
  card.className = "book-card";

  const image = document.createElement("img");
  image.src = book.image ||
    "https://placehold.co/300x400/14223a/ffffff?text=BOOK";
  image.alt = book.title || "Kitob";
  image.loading = "lazy";

  const title = document.createElement("h3");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author || "Muallif ko‘rsatilmagan";

  const price = document.createElement("p");
  price.textContent = formatPrice(book.price);

  const actions = document.createElement("div");
  actions.style.display = "flex";
  actions.style.gap = "8px";
  actions.style.marginTop = "12px";

  const open = document.createElement("a");
  open.className = "btn";
  open.href = "book-details.html?id=" + encodeURIComponent(book.id);
  open.textContent = "Kitobni ochish";

  const favorite = document.createElement("button");
  favorite.className = "btn-secondary";
  favorite.textContent = isFavorite(book.id) ? "♥" : "♡";
  favorite.title = "Sevimlilarga qo‘shish";

  favorite.addEventListener("click", () => {
    const saved = toggleFavorite(book.id);
    favorite.textContent = saved ? "♥" : "♡";
  });

  actions.append(open, favorite);
  card.append(image, title, author, price, actions);

  return card;
}

// Kitoblarni sahifaga chiqarish
function renderBooks(container, list) {
  if (!container) return;

  container.innerHTML = "";

  if (!list.length) {
    container.textContent = "Hozircha kitoblar topilmadi.";
    return;
  }

  list.forEach(book => {
    container.appendChild(createBookCard(book));
  });
}

// Bosh sahifadagi kitoblar
const featuredContainer = document.getElementById("featured-books");

if (featuredContainer) {
  const allBooks = getAllBooks();
  renderBooks(featuredContainer, allBooks.slice(0, 6));
}

// Katalog sahifasi
const catalogContainer = document.getElementById("catalog");

if (catalogContainer) {
  const allBooks = getAllBooks();
  const searchInput = document.getElementById("search");
  const categorySelect = document.getElementById("category-filter");

  const norm = text => (text || "").toLowerCase().replace(/['‘’ʻʼ`]/g, "");
  const asked = new URLSearchParams(location.search).get("category");

  if (categorySelect) {
    const names = ["Roman", "Detektiv", "Tarixiy", "Fantaziya", "Psixologiya", ...allBooks.map(b => b.category), asked];
    const have = [...categorySelect.options].map(o => o.value);
    new Set(names.filter(n => n && !have.includes(n))).forEach(n => categorySelect.add(new Option(n, n)));
    if (asked) categorySelect.value = asked;
  }

  function updateCatalog() {
    const word = searchInput
      ? norm(searchInput.value.trim())
      : "";

    const category = categorySelect
      ? categorySelect.value
      : "";

    const filtered = allBooks.filter(book => {
      const matchesName =
        norm(book.title).includes(word) ||
        norm(book.author).includes(word);

      const matchesCategory =
        !category || book.category === category;

      return matchesName && matchesCategory;
    });

    renderBooks(catalogContainer, filtered);
  }

  if (searchInput) {
    searchInput.addEventListener("input", updateCatalog);
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", updateCatalog);
  }

  updateCatalog();
}

// Sevimlilar sahifasi
const favoritesContainer = document.getElementById("favorite-books");

if (favoritesContainer) {
  const favoriteIds = getFavorites();

  const favoriteBooks = getAllBooks().filter(book =>
    favoriteIds.some(id => String(id) === String(book.id))
  );

  renderBooks(favoritesContainer, favoriteBooks);
}

// Mashhur kitoblar sahifasi
const popularContainer = document.getElementById("popular-books");

if (popularContainer) {
  const popularBooks = [...getAllBooks()].sort(
    (a, b) => Number(b.views || 0) - Number(a.views || 0)
  );

  renderBooks(popularContainer, popularBooks);
}

// Kategoriyalar sahifasi
const categoryContainer = document.getElementById("category-books");

if (categoryContainer) {
  renderBooks(categoryContainer, getAllBooks());
}