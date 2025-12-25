// need to add a close button to the model
// need to add toggle for the read status
// need to add backend to store the books
// and delete books from backend
// need to add validation for the form inputs
// need to improve the styling of the app
// and dont forget to delete the html for the first book-card

const myLibrary = [];

function Book(title, author, pages, read) {
  // Book constructor
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function render(book) {
  let bookshelf = document.querySelector(".bookshelf");

  let bookCard = document.createElement("div");
  bookCard.classList.add("book-card");

  bookCard.dataset.index = myLibrary.indexOf(book);

  bookCard.innerHTML = `
    <div class="book-title">${book.title}</div>
    <div class="book-author">${book.author}</div>
    <div class="book-pages">${book.pages} pages</div>
    <div class="book-read">${book.read ? "Read" : "Not Read Yet"}</div> 
    <button class="book-state">done</button>
    
    <button class="book-delete">remove</button>`;
  bookshelf.appendChild(bookCard);
}

function addBookToLibrary() {
  // take params, create book then store it in the array
  let title = document.querySelector(".title").value;
  let author = document.querySelector(".author").value;
  let pages = document.querySelector(".pages").value;
  let read = document.querySelector(".is-read").checked;

  let newBook = new Book(title, author, pages, read);

  myLibrary.push(newBook);
  render(newBook);
}

let newBookbutton = document.querySelector(".btn-add");
newBookbutton.addEventListener("click", function () {
  let newBookform = document.querySelector(".model");
  newBookform.style.display = "block";
});

document
  .querySelector(".add-book")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    addBookToLibrary();
    document.querySelector(".model").style.display = "none";
  });

function removeBook(index) {
  myLibrary.splice(index, 1);
}

document.querySelector(".bookshelf").addEventListener("click", (event) => {
  if (event.target.classList.contains("book-delete")) {
    const bookCard = event.target.closest(".book-card");
    const index = bookCard.dataset.index;

    removeBook(index);
    bookCard.remove();
  }
});
