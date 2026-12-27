INSERT INTO authors (name)
SELECT DISTINCT books.author
FROM books;
