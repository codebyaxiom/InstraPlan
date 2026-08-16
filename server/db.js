import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'instraplan',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true,
};

let pool = null;

export async function initDatabase() {
  try {
    // 1. Connect without database selected to ensure DB exists
    const rootConnection = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password,
      multipleStatements: true,
    });

    console.log(`🔌 Connected to MySQL server at ${dbConfig.host}:${dbConfig.port}`);

    // Create database if not exists
    await rootConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await rootConnection.end();

    // 2. Create the connection pool with the database
    pool = mysql.createPool(dbConfig);

    // 3. Run schema.sql to ensure all tables exist
    const schemaPath = path.join(__dirname, 'schema.sql');
    if (fs.existsSync(schemaPath)) {
      const schemaSql = fs.readFileSync(schemaPath, 'utf8');
      await pool.query(schemaSql);
      console.log('✅ Database schema verified & initialized successfully.');
    }

    // 4. Seed initial default roles & sample dataset if empty
    await seedDefaultData();

    return pool;
  } catch (error) {
    console.error('❌ Failed to initialize MySQL database:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error(
        '👉 Please ensure Laragon (MySQL) is running on port ' + dbConfig.port + '.'
      );
    }
    throw error;
  }
}

async function seedDefaultData() {
  try {
    // 1. Seed Roles
    const [rolesCount] = await pool.query('SELECT COUNT(*) as count FROM roles');
    if (rolesCount[0].count === 0) {
      console.log('🌱 Seeding default roles (Instructor, Student, Personal)...');
      const defaultRoles = [
        ['role-instructor', 'Instructor', 'GraduationCap', '#6366F1', 1],
        ['role-student', 'Student', 'BookOpen', '#10B981', 2],
        ['role-personal', 'Personal', 'Home', '#F59E0B', 3],
      ];

      for (const role of defaultRoles) {
        await pool.query(
          'INSERT INTO roles (id, name, icon, color, sort_order) VALUES (?, ?, ?, ?, ?)',
          role
        );
      }
      console.log('✨ Default roles created.');
    }

    // 2. Seed Projects if empty
    const [projCount] = await pool.query('SELECT COUNT(*) as count FROM projects');
    if (projCount[0].count === 0) {
      console.log('🌱 Seeding starter projects...');
      await pool.query(`
        INSERT INTO projects (id, role_id, name, description, status, start_date, end_date) VALUES
        ('proj-cs101', 'role-instructor', 'CS101 Intro to Computer Science', 'Undergraduate core course curriculum and grading', 'active', '2026-08-01', '2026-12-20'),
        ('proj-mit-ml', 'role-student', 'MIT Deep Learning & Thesis', 'Graduate degree research and coursework', 'active', '2026-09-01', '2026-11-30'),
        ('proj-personal', 'role-personal', 'Home & Life Admin', 'Personal tasks and health maintenance', 'active', '2026-08-01', '2026-12-31')
      `);
    }

    // 3. Seed Tasks if empty
    const [tasksCount] = await pool.query('SELECT COUNT(*) as count FROM tasks');
    if (tasksCount[0].count === 0) {
      console.log('🌱 Seeding starter tasks & subtasks...');
      const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 19).replace('T', ' ');
      const in3Days = new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 19).replace('T', ' ');
      const in5Days = new Date(Date.now() + 86400000 * 5).toISOString().slice(0, 19).replace('T', ' ');

      await pool.query(`
        INSERT INTO tasks (id, role_id, project_id, title, description, priority, status, due_date, estimated_minutes, sort_order) VALUES
        ('task-grade-midterms', 'role-instructor', 'proj-cs101', 'Grade Midterm Exam Papers', 'Review Section B coding submissions and enter letter grades in faculty portal.', 'P1', 'todo', ?, 90, 1),
        ('task-prep-slides', 'role-instructor', 'proj-cs101', 'Prepare Graph Neural Networks Slides', 'Draft 30 slides with interactive code snippets.', 'P2', 'todo', ?, 60, 2),
        ('task-mit-pset', 'role-student', 'proj-mit-ml', 'Submit MIT Problem Set 4 (Backprop)', 'Complete mathematical proofs and PyTorch autograd questions.', 'P1', 'todo', ?, 120, 1),
        ('task-mit-gpu', 'role-student', 'proj-mit-ml', 'Benchmark Transformer on GPU Cluster', 'Run test epoch on Slurm cluster and record inference latency.', 'P2', 'in_progress', ?, 90, 2),
        ('task-meal-prep', 'role-personal', 'proj-personal', 'Weekly Grocery Run & Meal Prep', 'Buy healthy vegetables and prepare lunch boxes for the week.', 'P4', 'todo', NULL, 45, 1)
      `, [tomorrow, in3Days, tomorrow, in5Days]);

      // Seed Subtasks
      await pool.query(`
        INSERT INTO subtasks (id, task_id, title, completed, sort_order) VALUES
        ('sub-1', 'task-grade-midterms', 'Download all submission archives from LMS', 1, 1),
        ('sub-2', 'task-grade-midterms', 'Run automated test scripts on student code', 1, 2),
        ('sub-3', 'task-grade-midterms', 'Upload final letter grades into faculty portal', 0, 3),
        ('sub-4', 'task-mit-gpu', 'Allocate GPU node on Slurm cluster', 1, 1),
        ('sub-5', 'task-mit-gpu', 'Run evaluation benchmark script', 0, 2),
        ('sub-6', 'task-mit-gpu', 'Plot loss curve and generate summary table', 0, 3)
      `);
    }

    // 4. Seed Schedule if empty
    const [schedCount] = await pool.query('SELECT COUNT(*) as count FROM schedule');
    if (schedCount[0].count === 0) {
      console.log('🌱 Seeding starter recurring timetable sessions...');
      await pool.query(`
        INSERT INTO schedule (id, role_id, title, location, day_of_week, start_time, end_time, notes) VALUES
        ('sched-cs101-mon', 'role-instructor', 'CS101 Main Lecture', 'Engineering Hall 204', 'monday', '09:00:00', '10:30:00', 'Bring HDMI adapter and slides'),
        ('sched-cs101-wed', 'role-instructor', 'CS101 Hands-on Lab Session', 'Lab Room 302', 'wednesday', '13:30:00', '15:00:00', 'Student coding exercises and mentoring'),
        ('sched-office-thu', 'role-instructor', 'Office Hours & Student Advising', 'Faculty Office 408B', 'thursday', '14:00:00', '16:00:00', 'Walk-ins welcome'),
        ('sched-mit-fri', 'role-student', 'MIT Deep Learning Seminar', 'Building 32 (Stata Center)', 'friday', '10:00:00', '11:30:00', 'Read assigned research papers beforehand')
      `);
    }
  } catch (err) {
    console.error('Error seeding default data:', err.message);
  }
}

export function getPool() {
  if (!pool) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return pool;
}
