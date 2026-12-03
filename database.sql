CREATE DATABASE IF NOT EXISTS fieldguide_gmo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fieldguide_gmo;

CREATE TABLE IF NOT EXISTS crops (
    id VARCHAR(24) PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    category VARCHAR(24) NOT NULL
) ENGINE=InnoDB;

INSERT INTO crops (id, name, category) VALUES
    ('maize', 'Maize', 'Grain'),
    ('soybean', 'Soybean', 'Oilseed'),
    ('canola', 'Canola', 'Oilseed'),
    ('papaya', 'Papaya', 'Fruit')
ON DUPLICATE KEY UPDATE name = VALUES(name), category = VALUES(category);

CREATE TABLE IF NOT EXISTS enquiries (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    crop_id VARCHAR(24) NOT NULL,
    visitor_name VARCHAR(80) NOT NULL,
    email VARCHAR(150) NOT NULL,
    question VARCHAR(1000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_enquiry_crop FOREIGN KEY (crop_id) REFERENCES crops(id)
) ENGINE=InnoDB;
