const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all meetings
router.get('/', (req, res) => {
  db.query('SELECT * FROM meetings', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get a single meeting
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM meetings WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Meeting not found' });
    res.json(results[0]);
  });
});

// Create a new meeting
router.post('/', (req, res) => {
  const { title, date, time, place, description } = req.body;
  db.query('INSERT INTO meetings (title, date, time, place, description) VALUES (?, ?, ?, ?, ?)', 
    [title, date, time, place, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, message: 'Meeting created' });
  });
});

// Update a meeting
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, date, time, place, description } = req.body;
  db.query('UPDATE meetings SET title = ?, date = ?, time = ?, place = ?, description = ? WHERE id = ?', 
    [title, date, time, place, description, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Meeting not found' });
    res.json({ message: 'Meeting updated' });
  });
});

// Delete a meeting
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM meetings WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Meeting not found' });
    res.json({ message: 'Meeting deleted' });
  });
});

module.exports = router;
