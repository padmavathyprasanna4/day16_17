// Sample book data
let books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 200, category: "Fiction" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", price: 250, category: "Fiction" },
  { title: "JavaScript Essentials", author: "John Doe", price: 300, category: "Programming" },
  { title: "CSS Mastery", author: "Jane Smith", price: 180, category: "Programming" },
  { title: "History of Europe", author: "Alan Turing", price: 220, category: "History" }
];

// Initialize cart from LocalStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartCount();

// Populate category filter dynamically
const categorySet = new Set(books.map(book => book.category));
const categoryFilter = document.getElementById('categoryFilter');
categorySet.forEach(cat => {
  const option = document.createElement('option');
  option.value = cat;
  option.textContent = cat;
  categoryFilter.appendChild(option);
});

displayBooks();

// Display books in table
function displayBooks() {
  const tbody = document.querySelector('#bookTable tbody');
  tbody.innerHTML = '';

  const searchQuery = document.getElementById('searchInput').value.toLowerCase();
  const category = document.getElementById('categoryFilter').value;
  const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
  const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;

  const filteredBooks = books.filter(book => {
    return (
      (book.title.toLowerCase().includes(searchQuery) || book.author.toLowerCase().includes(searchQuery)) &&
      (category === "" || book.category === category) &&
      (book.price >= minPrice && book.price <= maxPrice)
    );
  });

  filteredBooks.forEach((book, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.category}</td>
      <td>₹${book.price}</td>
      <td><button onclick="addToCart(${index})">Add to Cart</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Add book to cart
function addToCart(index) {
  cart.push(books[index]);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${books[index].title} added to cart.`);
}

// Update cart count display
function updateCartCount() {
  document.getElementById('cartCount').textContent = cart.length;
}