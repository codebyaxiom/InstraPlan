import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db.js';

const router = express.Router();

// GET all roles
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM roles ORDER BY sort_order ASC, created_at ASC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new role
router.post('/', async (req, res) => {
  try {
    const { name, icon = 'Layers', color = '#6366F1', sort_order = 0 } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Role name is required' });
    }

    const id = req.body.id || `role-${uuidv4()}`;
    const pool = getPool();
    await pool.query(
      'INSERT INTO roles (id, name, icon, color, sort_order) VALUES (?, ?, ?, ?, ?)',
      [id, name, icon, color, sort_order]
    );

    const [newRole] = await pool.query('SELECT * FROM roles WHERE id = ?', [id]);
    res.status(201).json(newRole[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update role
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, color, sort_order } = req.body;
    const pool = getPool();

    await pool.query(
      `UPDATE roles 
       SET name = COALESCE(?, name),
           icon = COALESCE(?, icon),
           color = COALESCE(?, color),
           sort_order = COALESCE(?, sort_order)
       WHERE id = ?`,
      [name, icon, color, sort_order, id]
    );

    const [updated] = await pool.query('SELECT * FROM roles WHERE id = ?', [id]);
    if (updated.length === 0) {
      return res.status(404).json({ error: 'Role not found' });
    }
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE role
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM roles WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Role not found' });
    }
    res.json({ message: 'Role deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
