CREATE TABLE books_authors
(
    author_id CHAR(36) NOT NULL,
    book_id   CHAR(36) NOT NULL,

    PRIMARY KEY (author_id, book_id),

    FOREIGN KEY (author_id) REFERENCES authors (id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books (id) ON DELETE CASCADE
);