import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db.js';

const router = express.Router();

// GET all subtasks (optionally filtered by task_id)
router.get('/', async (req, res) => {
  try {
    const { task_id } = req.query;
    const pool = getPool();
    let query = 'SELECT * FROM subtasks WHERE 1=1';
    const params = [];

    if (task_id) {
      query += ' AND task_id = ?';
      params.push(task_id);
    }

    query += ' ORDER BY sort_order ASC, created_at ASC';
    const [rows] = await pool.query(query, params);
    // Convert boolean 0/1 to real boolean for JSON
    const formatted = rows.map((r) => ({ ...r, completed: Boolean(r.completed) }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create subtask
router.post('/', async (req, res) => {
  try {
    const { task_id, title, completed = false, sort_order = 0 } = req.body;
    if (!task_id || !title) {
      return res.status(400).json({ error: 'task_id and title are required' });
    }

    const id = req.body.id || `sub-${uuidv4()}`;
    const pool = getPool();

    await pool.query(
      'INSERT INTO subtasks (id, task_id, title, completed, sort_order) VALUES (?, ?, ?, ?, ?)',
      [id, task_id, title, completed ? 1 : 0, sort_order]
    );

    const [newSubtask] = await pool.query('SELECT * FROM subtasks WHERE id = ?', [id]);
    res.status(201).json({ ...newSubtask[0], completed: Boolean(newSubtask[0].completed) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update subtask
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed, sort_order } = req.body;
    const pool = getPool();

    await pool.query(
      `UPDATE subtasks
       SET title = COALESCE(?, title),
           completed = COALESCE(?, completed),
           sort_order = COALESCE(?, sort_order)
       WHERE id = ?`,
      [title, completed !== undefined ? (completed ? 1 : 0) : null, sort_order, id]
    );

    const [updated] = await pool.query('SELECT * FROM subtasks WHERE id = ?', [id]);
    if (updated.length === 0) {
      return res.status(404).json({ error: 'Subtask not found' });
    }
    res.json({ ...updated[0], completed: Boolean(updated[0].completed) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE subtask
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM subtasks WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Subtask not found' });
    }
    res.json({ message: 'Subtask deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
