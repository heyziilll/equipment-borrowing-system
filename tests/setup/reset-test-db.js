const fs = require("node:fs");
const path = require("node:path");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt"); // Kung 'bcrypt' ang naka-install sa package.json mo, palitan ng 'bcrypt'

module.exports = async function setup() {
    if (process.env.DB_NAME !== "ebs_db_test") {
        throw new Error(
            `Refusing to reset ${process.env.DB_NAME} — tests must use ebs_db_test`
        );
    }

    const conn = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        multipleStatements: true
    });

    // Drop child tables first so the schema can be re-applied cleanly every run
    await conn.query(`
        SET FOREIGN_KEY_CHECKS = 0;
        DROP TABLE IF EXISTS audit_logs;
        DROP TABLE IF EXISTS notifications;
        DROP TABLE IF EXISTS damage_reports;
        DROP TABLE IF EXISTS returns;
        DROP TABLE IF EXISTS borrow_transactions;
        DROP TABLE IF EXISTS reservations;
        DROP TABLE IF EXISTS equipment;
        DROP TABLE IF EXISTS categories;
        DROP TABLE IF EXISTS auth_tokens;
        DROP TABLE IF EXISTS users;
        DROP TABLE IF EXISTS roles;
        SET FOREIGN_KEY_CHECKS = 1;
    `);

    // Read schema.sql and strip CREATE DATABASE / USE ebs_db so it stays in ebs_db_test
    const rawSchema = fs.readFileSync(
       path.join(__dirname, "../../database/schema.sql"),
        "utf8"
    );
    const cleanSchema = rawSchema
        .replace(/CREATE\s+DATABASE[\s\S]*?;/gi, "")
        .replace(/USE\s+`?\w+`?\s*;/gi, "");

    await conn.query(cleanSchema);

    // Seed test accounts (password: test-password)
    const hash = await bcrypt.hash("test-password", 10);
    await conn.query(
        `INSERT INTO users (id, role_id, student_id, full_name, email, program, password_hash, email_verified_at) VALUES
          (1, 1, '2026-0001', 'Ana Reyes',        's1@my.cspc.edu.ph',     'BSIT', ?, NOW()),
          (2, 1, '2026-0002', 'Marco Villanueva', 's2@my.cspc.edu.ph',     'BSIT', ?, NOW()),
          (3, 3, NULL,        'Liza Bautista',    'staff1@cspc.edu.ph',    NULL,   ?, NOW()),
          (4, 1, '2026-0003', 'Jun Ocampo',       's3@my.cspc.edu.ph',     'BSCS', ?, NOW()),
          (5, 4, NULL,        'Admin User',       'admin@cspc.edu.ph',     NULL,   ?, NOW())`,
        [hash, hash, hash, hash, hash]
    );

    // Seed category & equipment
    await conn.query(
        `INSERT INTO categories (id, name, description) VALUES
          (1, 'Electronics', 'Laptops, projectors, and cameras')`
    );
    await conn.query(
        `INSERT INTO equipment (id, asset_code, name, category_id, qr_code, quantity, location, status, created_by) VALUES
          (1, 'EQ-TEST-001', 'Epson Projector', 1, 'QR-TEST-001', 2, 'CCS Lab 1', 'Available', 5)`
    );

    // Seed reservations (record id 7 owned by user 1 for the cross-account test)
    await conn.query(
        `INSERT INTO reservations (id, reservation_code, equipment_id, borrower_id, pickup_at, due_at, purpose, status) VALUES
          (7,  'RES-TEST-0007', 1, 1, '2026-12-21 08:00:00', '2026-12-21 16:00:00', 'thesis defense presentation', 'pending'),
          (12, 'RES-TEST-0012', 1, 2, '2026-12-22 08:00:00', '2026-12-22 16:00:00', 'class reporting demo',        'approved')`
    );

    await conn.end();
};