CREATE TABLE books
(
    id          CHAR(36) PRIMARY KEY  DEFAULT (UUID()),
    name        VARCHAR(255) NOT NULL,
    author      VARCHAR(255) NOT NULL,
    year        INT UNSIGNED NOT NULL,
    pages       INT UNSIGNED NOT NULL,
    image       VARCHAR(255) NULL,
    description TEXT         NULL,
    isbn        VARCHAR(100) NULL,
    clicks      INT UNSIGNED NOT NULL DEFAULT 0,
    softDelete  BOOLEAN      NOT NULL DEFAULT FALSE,
    createdAt   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);