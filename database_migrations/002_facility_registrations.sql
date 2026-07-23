CREATE TABLE IF NOT EXISTS facility_registrations (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    blood_bank_id BIGINT UNSIGNED NULL,
    license_number VARCHAR(100) NOT NULL UNIQUE,
    contact_person VARCHAR(255) NOT NULL,
    emergency_line VARCHAR(30) NULL,
    city VARCHAR(100) NOT NULL,
    verification_status VARCHAR(30) NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_facility_registration_status (verification_status),
    CONSTRAINT fk_facility_registration_blood_bank FOREIGN KEY (blood_bank_id) REFERENCES blood_banks(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
