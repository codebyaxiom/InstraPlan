import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db.js';

const router = express.Router();

// GET all tasks (optionally filtered by role_id, project_id, status)
router.get('/', async (req, res) => {
  try {
    const { role_id, project_id, status } = req.query;
    const pool = getPool();
    let query = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (role_id) {
      query += ' AND role_id = ?';
      params.push(role_id);
    }
    if (project_id) {
      query += ' AND project_id = ?';
      params.push(project_id);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY sort_order ASC, due_date ASC, created_at DESC';
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create task
router.post('/', async (req, res) => {
  try {
    const {
      role_id,
      project_id = null,
      title,
      description = '',
      priority = 'P3',
      status = 'todo',
      due_date = null,
      start_date = null,
      estimated_minutes = 0,
      sort_order = 0,
    } = req.body;

    if (!role_id || !title) {
      return res.status(400).json({ error: 'role_id and title are required' });
    }

    const id = req.body.id || `task-${uuidv4()}`;
    const pool = getPool();

    await pool.query(
      `INSERT INTO tasks (id, role_id, project_id, title, description, priority, status, due_date, start_date, estimated_minutes, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        role_id,
        project_id || null,
        title,
        description,
        priority,
        status,
        due_date ? new Date(due_date) : null,
        start_date ? new Date(start_date) : null,
        estimated_minutes,
        sort_order,
      ]
    );

    const [newTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
    res.status(201).json(newTask[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update task
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      role_id,
      project_id,
      title,
      description,
      priority,
      status,
      due_date,
      start_date,
      estimated_minutes,
      sort_order,
      completed_at,
    } = req.body;

    const pool = getPool();

    // Fetch existing task first to ensure safe partial updates
    const [existing] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    const current = existing[0];

    // Compute updated completed_at timestamp
    let nextCompletedAt = current.completed_at;
    if (status === 'completed' && !current.completed_at) {
      nextCompletedAt = new Date();
    } else if (status && status !== 'completed') {
      nextCompletedAt = null;
    }
    if (completed_at !== undefined) {
      nextCompletedAt = completed_at ? new Date(completed_at) : null;
    }

    await pool.query(
      `UPDATE tasks
       SET role_id = ?,
           project_id = ?,
           title = ?,
           description = ?,
           priority = ?,
           status = ?,
           due_date = ?,
           start_date = ?,
           estimated_minutes = ?,
           sort_order = ?,
           completed_at = ?
       WHERE id = ?`,
      [
        role_id !== undefined ? role_id : current.role_id,
        project_id !== undefined ? (project_id || null) : current.project_id,
        title !== undefined ? title : current.title,
        description !== undefined ? description : current.description,
        priority !== undefined ? priority : current.priority,
        status !== undefined ? status : current.status,
        due_date !== undefined ? (due_date ? new Date(due_date) : null) : current.due_date,
        start_date !== undefined ? (start_date ? new Date(start_date) : null) : current.start_date,
        estimated_minutes !== undefined ? estimated_minutes : current.estimated_minutes,
        sort_order !== undefined ? sort_order : current.sort_order,
        nextCompletedAt,
        id,
      ]
    );

    const [updated] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
