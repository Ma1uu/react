const express = require('express');
const app = express();
const path = require('path');
const bodyParser = require('body-parser');


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));


const alunosRoutes = require('./routes/alunos');
const cursosRoutes = require('./routes/cursos');


app.use('/alunos', alunosRoutes);
app.use('/cursos', cursosRoutes);


app.get('/', (req, res) => {
  res.render('home');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
