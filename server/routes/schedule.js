import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db.js';

const router = express.Router();

// GET all recurring schedule entries (optionally filtered by role_id, day_of_week)
router.get('/', async (req, res) => {
  try {
    const { role_id, day_of_week } = req.query;
    const pool = getPool();
    let query = 'SELECT * FROM schedule WHERE 1=1';
    const params = [];

    if (role_id) {
      query += ' AND role_id = ?';
      params.push(role_id);
    }
    if (day_of_week) {
      query += ' AND day_of_week = ?';
      params.push(day_of_week);
    }

    query += ' ORDER BY FIELD(day_of_week, "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"), start_time ASC';
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create schedule entry
router.post('/', async (req, res) => {
  try {
    const {
      role_id,
      title,
      location = '',
      day_of_week,
      start_time,
      end_time,
      effective_from = null,
      effective_until = null,
      color = null,
      notes = '',
    } = req.body;

    if (!role_id || !title || !day_of_week || !start_time || !end_time) {
      return res.status(400).json({
        error: 'role_id, title, day_of_week, start_time, and end_time are required',
      });
    }

    const id = req.body.id || `sched-${uuidv4()}`;
    const pool = getPool();

    await pool.query(
      `INSERT INTO schedule (id, role_id, title, location, day_of_week, start_time, end_time, effective_from, effective_until, color, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, role_id, title, location, day_of_week, start_time, end_time, effective_from, effective_until, color, notes]
    );

    const [newSchedule] = await pool.query('SELECT * FROM schedule WHERE id = ?', [id]);
    res.status(201).json(newSchedule[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update schedule entry
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      role_id,
      title,
      location,
      day_of_week,
      start_time,
      end_time,
      effective_from,
      effective_until,
      color,
      notes,
    } = req.body;

    const pool = getPool();

    await pool.query(
      `UPDATE schedule
       SET role_id = COALESCE(?, role_id),
           title = COALESCE(?, title),
           location = COALESCE(?, location),
           day_of_week = COALESCE(?, day_of_week),
           start_time = COALESCE(?, start_time),
           end_time = COALESCE(?, end_time),
           effective_from = COALESCE(?, effective_from),
           effective_until = COALESCE(?, effective_until),
           color = COALESCE(?, color),
           notes = COALESCE(?, notes)
       WHERE id = ?`,
      [role_id, title, location, day_of_week, start_time, end_time, effective_from, effective_until, color, notes, id]
    );

    const [updated] = await pool.query('SELECT * FROM schedule WHERE id = ?', [id]);
    if (updated.length === 0) {
      return res.status(404).json({ error: 'Schedule entry not found' });
    }
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE schedule entry
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM schedule WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Schedule entry not found' });
    }
    res.json({ message: 'Schedule entry deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
