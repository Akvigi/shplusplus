INSERT INTO books_authors (book_id, author_id)
SELECT books.id, authors.id
FROM books
         INNER JOIN authors ON books.author = authors.name
;
