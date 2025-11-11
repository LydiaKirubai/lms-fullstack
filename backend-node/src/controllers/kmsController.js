const pool = require('../../db');

const list = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM kms_articles ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM kms_articles WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { title, body, author_id } = req.body;
    const [result] = await pool.query(
      'INSERT INTO kms_articles (title, body, author_id) VALUES (?,?,?)',
      [title, body, author_id || null]
    );
    res.json({ id: result.insertId, title, body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const { title, body } = req.body;
    await pool.query('UPDATE kms_articles SET title = ?, body = ? WHERE id = ?', [
      title,
      body,
      req.params.id,
    ]);
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM kms_articles WHERE id = ?', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { list, getOne, create, update, remove };
