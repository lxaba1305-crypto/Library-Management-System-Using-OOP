class Book {
    constructor(id, title, author, year, isBorrowed) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
        this.isBorrowed = isBorrowed;
    }

    getDetails() {
        return `${this.title} by ${this.author}, published in ${this.year}. ${this.isBorrowed ? 'Currently borrowed.' : 'Available for borrowing.'}`;
    }

    borrow() {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            return `You have borrowed "${this.title}".`;
        } else {
            return `"${this.title}" is already borrowed.`;
        }
    }

    returnBook() {
        if (this.isBorrowed) {
            this.isBorrowed = false;
            return `You have returned "${this.title}".`;
        } else {
            return `"${this.title}" was not borrowed.`;
        }
    }
}

class EBook extends Book {
    constructor(id, title, author, year, isBorrowed, fileSize) {
        super(id, title, author, year, isBorrowed);
        this.fileSize = fileSize; // in MB
    }

    getDetails() {
        return `${super.getDetails()} File size: ${this.fileSize}MB.`;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    addBooks(book) {
        this.books = this.books.concat(book);
    }

    listBooks() {
        return this.books.map(book => book.getDetails()).join('\n');
    }

    borrowBook(id) {
        const book = this.books.find(b => b.id === id);
        if (book) {
            return book.borrow();
        } else {
            return `Book with ID ${id} not found.`;
        }
    }

    findBook(id) {
        return this.books.find(b => b.id === id);
    }
}

// AudioBook class
class AudioBook extends Book {
    constructor(id, title, author, year, isBorrowed, duration, narrator) {
        super(id, title, author, year, isBorrowed);
        this.duration = duration; // in hours
        this.narrator = narrator;
    }

    getDetails() {
        return `${super.getDetails()} Duration: ${this.duration} hours. Narrator: ${this.narrator}.`;
    }
}

const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const yearInput = document.getElementById("year");
const typeSelect = document.getElementById("type");

const extra1Input = document.getElementById("extra1");
const extra2Input = document.getElementById("extra2");

// --- Interactivity and functionality ---
const library = new Library();
let bookIdCounter = 1;

// Update extra labels depending on type
typeSelect.addEventListener('change', () => {
    const type = typeSelect.value;
    if (type === 'ebook') {
        document.getElementById('extra1-label').textContent = 'File Size (MB)';
        document.getElementById('extra2-label').textContent = '';
        extra2Input.style.display = 'none';
    } else if (type === 'audiobook') {
        document.getElementById('extra1-label').textContent = 'Duration (hours)';
        document.getElementById('extra2-label').textContent = 'Narrator';
        extra2Input.style.display = 'block';
    } else {
        document.getElementById('extra1-label').textContent = 'Extra Info';
        document.getElementById('extra2-label').textContent = '';
        extra2Input.style.display = 'none';
    }
});

// Function to render library
function renderLibrary() {
    bookList.innerHTML = '';
    library.books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book';
        if (book.isBorrowed) div.classList.add('borrowed');

        let details = book.getDetails();
        div.innerHTML = `<h3>${book.title}</h3><p>${details}</p>`;

        const borrowBtn = document.createElement('button');
        borrowBtn.textContent = book.isBorrowed ? 'Return' : 'Borrow';
        borrowBtn.addEventListener('click', () => {
            if (book.isBorrowed) {
                alert(book.returnBook());
            } else {
                alert(book.borrow());
            }
            renderLibrary();
        });

        div.appendChild(borrowBtn);
        bookList.appendChild(div);
    });
}

// Handle form submit
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const type = typeSelect.value;
    let newBook;

    if (type === 'ebook') {
        const fileSize = extra1Input.value || 0;
        newBook = new EBook(bookIdCounter++, titleInput.value, authorInput.value, yearInput.value, false, fileSize);
    } else if (type === 'audiobook') {
        const duration = extra1Input.value || 0;
        const narrator = extra2Input.value || 'Unknown';
        newBook = new AudioBook(bookIdCounter++, titleInput.value, authorInput.value, yearInput.value, false, duration, narrator);
    } else {
        newBook = new Book(bookIdCounter++, titleInput.value, authorInput.value, yearInput.value, false);
    }

    library.addBook(newBook);
    renderLibrary();

    // Reset form
    bookForm.reset();
    extra2Input.style.display = 'none';
});

