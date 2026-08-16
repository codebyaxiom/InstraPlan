import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db.js';

const router = express.Router();

// GET all projects (optionally filtered by role_id)
router.get('/', async (req, res) => {
  try {
    const { role_id, status } = req.query;
    const pool = getPool();
    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (role_id) {
      query += ' AND role_id = ?';
      params.push(role_id);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create project
router.post('/', async (req, res) => {
  try {
    const { role_id, name, description = '', status = 'active', start_date = null, end_date = null } = req.body;
    if (!role_id || !name) {
      return res.status(400).json({ error: 'role_id and project name are required' });
    }

    const id = req.body.id || `proj-${uuidv4()}`;
    const pool = getPool();
    await pool.query(
      `INSERT INTO projects (id, role_id, name, description, status, start_date, end_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, role_id, name, description, status, start_date, end_date]
    );

    const [newProject] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    res.status(201).json(newProject[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update project
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { role_id, name, description, status, start_date, end_date } = req.body;
    const pool = getPool();

    await pool.query(
      `UPDATE projects 
       SET role_id = COALESCE(?, role_id),
           name = COALESCE(?, name),
           description = COALESCE(?, description),
           status = COALESCE(?, status),
           start_date = COALESCE(?, start_date),
           end_date = COALESCE(?, end_date)
       WHERE id = ?`,
      [role_id, name, description, status, start_date, end_date, id]
    );

    const [updated] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    if (updated.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ message: 'Project deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
