const bookForm = document.getElementById("bookForm");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const bookList = document.getElementById("bookList");
const wantCount = document.getElementById("wantCount");
const readingCount = document.getElementById("readingCount");
const doneCount = document.getElementById("doneCount");
let books = [
    {
        id: 1,
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        status: "reading"
    },
    {
        id: 2,
        title: "CSS Secrets",
        author: "Lea Verou",
        status: "want"
    },
    {
        id: 3,
        title: "HTML & CSS",
        author: "Jon Duckett",
        status: "done"
    }
];
let currentFilter = "all";
function render() {
    bookList.innerHTML = "";
    let filtered = books.filter(book => {
        return currentFilter === "all" || book.status === currentFilter;
    });
    wantCount.textContent = books.filter(book => book.status === "want").length;
    readingCount.textContent = books.filter(book => book.status === "reading").length;
    doneCount.textContent = books.filter(book => book.status === "done").length;
    if (filtered.length === 0) {
        bookList.innerHTML = `
        <div class="empty">
            کتابی پیدا نشد
        </div>`
        ;
        return;
    }
    filtered.forEach(book => {
        let statusText = "";
        if (book.status === "want") {
            statusText = "می‌خواهم";
        } else if (book.status === "reading") {
            statusText = "در حال خواندن";
        } else {
            statusText = "تمام شده";
        }
        bookList.innerHTML += `
        <div class="book">
            <span class="status">${statusText}</span>
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <div class="actions">
                <button class="change" data-id="${book.id}">
                    تغییر وضعیت
                </button>
                <button class="delete" data-id="${book.id}">
                    حذف
                </button>
            </div>
        </div>`
        ;
    });
}
bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let title = titleInput.value.trim();
    let author = authorInput.value.trim();
    if (title === "" || author === "") {
        return;
    }
    books.push({
        id: Date.now(),
        title: title,
        author: author,
        status: "want"
    });
    titleInput.value = "";
    authorInput.value = "";
    render();
});
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", function () {
        document.querySelector(".filter.active").classList.remove("active");
        this.classList.add("active");
        currentFilter = this.dataset.filter;
        render();
    });
});
bookList.addEventListener("click", function (e) {
    let id = Number(e.target.dataset.id);
    if (e.target.classList.contains("delete")) {
        books = books.filter(book => book.id !== id);
        render();
    }
    if (e.target.classList.contains("change")) {
        books.forEach(book => {
            if (book.id === id) {
                if (book.status === "want") {
                    book.status = "reading";
                } else if (book.status === "reading") {
                    book.status = "done";
                } else {
                    book.status = "want";
                }
            }
        });
        render();
    }
});
render();