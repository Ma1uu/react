const express = require('express');
const router = express.Router();

router.get('/add', (req, res) => {
  res.render('cursos/add');
});

router.get('/edit/:id', (req, res) => {
  res.render('cursos/edit', { id: req.params.id });
});

router.get('/show/:id', (req, res) => {
  res.render('cursos/show', { id: req.params.id });
});

module.exports = router;
