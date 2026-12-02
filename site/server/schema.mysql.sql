-- Contact messages table (docs/03_design.md §3.4). Run once in phpMyAdmin on InfinityFree.
-- created_at is written by contact.php in UTC, so the result does not depend on the MySQL time zone.
CREATE TABLE IF NOT EXISTS contact_messages (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  created_at  DATETIME     NOT NULL,
  lang        CHAR(2)      NOT NULL,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(254) NOT NULL,
  message     TEXT         NOT NULL,
  ip_hash     CHAR(64)     NOT NULL,
  INDEX idx_created (created_at),
  INDEX idx_ip_time (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reading messages (phpMyAdmin → SQL):
--   SELECT created_at, lang, name, email, message FROM contact_messages ORDER BY created_at DESC;
-- Deleting a message on request:
--   DELETE FROM contact_messages WHERE id = ?;
