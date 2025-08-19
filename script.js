// Add New Book
const newBookBtn = document.getElementById("new-book-btn");
const grid = document.querySelector(".grid");

function addBookCard(name, author, pages) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.innerHTML = `
    <h2>${name}</h2>
    <div class="field"><label>Author:</label> <input type="text" value="${author}" readonly></div>
    <div class="field"><label>Pages:</label> <input type="number" value="${pages}" readonly></div>
    <div class="actions">
      <button class="btn btn-read" type="button">Read</button>
      <button class="btn btn-remove" type="button">Remove Book</button>
    </div>
  `;
  grid.appendChild(card);

// Read-Not Read
  card.querySelector(".btn-read").addEventListener("click", (e) => {
    const btn = e.target;
    btn.textContent = btn.textContent === "Read" ? "Not Read" : "Read";
    btn.classList.toggle("not-read");
  });

// Remove book
  card.querySelector(".btn-remove").addEventListener("click", (e) => {
    e.target.closest(".card").remove();
  });
}

// Book
function addBook() {
  const name = prompt("Enter Book Name:");
  const author = prompt("Enter Author:");
  const pages = prompt("Enter Pages:");
  if (name && author && pages) {
    addBookCard(name, author, pages);
  } else {
    alert("Please fill all fields!");
  }
}

// Add New Book
newBookBtn.addEventListener("click", addBook);

// Read
document.querySelectorAll(".btn-read").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.textContent = e.target.textContent === "Read" ? "Not Read" : "Read";
    e.target.classList.toggle("not-read");
  });
});

// Remove
document.querySelectorAll(".btn-remove").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.closest(".card").remove();
  });
});
