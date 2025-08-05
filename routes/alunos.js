const express = require('express');
const router = express.Router();

router.get('/add', (req, res) => {
  res.render('alunos/add');
});

router.get('/edit/:id', (req, res) => {
  res.render('alunos/edit', { id: req.params.id });
});

router.get('/show/:id', (req, res) => {
  res.render('alunos/show', { id: req.params.id });
});

module.exports = router;
