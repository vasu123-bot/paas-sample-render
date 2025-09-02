-- Create a notices table
CREATE TABLE IF NOT EXISTS notices (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insert a sample notice
INSERT INTO notices (title, content)
VALUES ('Welcome', 'This is your first notice on the board!');
