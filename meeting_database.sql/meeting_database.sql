CREATE DATABASE IF NOT EXISTS meeting_management;
-- 1. Store user account details
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Store meeting details
CREATE TABLE meetings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    title VARCHAR(200),
    file_name VARCHAR(255),
    meeting_date DATETIME,
    status VARCHAR(50) DEFAULT 'UPLOADED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 3. Store meeting transcripts
CREATE TABLE transcripts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    meeting_id BIGINT NOT NULL,
    speaker VARCHAR(100),
    start_time DOUBLE,
    end_time DOUBLE,
    transcript_text TEXT,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id)
);

-- 4. Store meeting summaries
CREATE TABLE summaries (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    meeting_id BIGINT NOT NULL,
    summary_text LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id)
);

-- 5. Store extracted tasks and bugs
CREATE TABLE tasks (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    meeting_id BIGINT NOT NULL,
    task_title VARCHAR(255) NOT NULL,
    description TEXT,
    task_type VARCHAR(50),
    assignee VARCHAR(100),
    deadline DATE,
    priority VARCHAR(30),
    status VARCHAR(50) DEFAULT 'PENDING',
    dependency TEXT,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id)
);

-- 6. Store task status history
CREATE TABLE task_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    task_id BIGINT NOT NULL,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id)
);

-- 7. Store GitHub issue details
CREATE TABLE github_issues (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    task_id BIGINT NOT NULL,
    github_issue_id BIGINT,
    issue_url VARCHAR(500),
    issue_status VARCHAR(50),
    FOREIGN KEY (task_id) REFERENCES tasks(id)
);