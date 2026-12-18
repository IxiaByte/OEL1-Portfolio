CREATE DATABASE IF NOT EXISTS eportfolio_db;
USE eportfolio_db;

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    category VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    stack VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, category, year, stack, description) VALUES
('TableTap', 'web', 2026, 'Next.js, Node.js, MongoDB', 'Hardware-integrated QR table ordering and budget-companion ecosystem.'),
('UniNexus', 'web', 2026, 'React, PHP, MySQL', 'Role-based university engagement platform.'),
('IxiaNode', 'web', 2026, 'Product Design, Full-Stack', 'Verified extracurricular ledger and e-transcript platform.'),
('PyroRoute', 'systems', 2026, 'C++, Graph Algorithms', 'Hybrid Dinic-Dijkstra wildfire evacuation routing framework.'),
('Smart Water Controller', 'hardware', 2026, 'Multisim, Proteus, DLD', 'Sequential utility-sensed water controller with dry-run protection.');
