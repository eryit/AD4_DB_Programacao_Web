const express = require('express');
const router = express.Router()
const cors = require('cors')

const app = express();
const porta = 3000
app.use(express.json())

app.use(cors({
    origin: '*'
}))

app.get('/', (req, res) => {
    res.send('Página inicial');
});

app.get('/sobre', (req, res) => {
    res.send('Esta é a página sobre')
})

// Adicionando a pasta de rotas ao index.js
app.use('/', require('./routes'))

// PROFESSORES
/*
app.get('/professores', (req, res) => {
    //carrega o arquivo professores.json
    const professores = require('./public/professores.json')

    //envia o arquivo JSON como resposta
    res.json(professores)
})

// INCLUSÃO DE DADOS
app.post('/professores', (req, res) => {
    console.log(req.body)
    res.send('A requisição POST para professores/ chegou '+req.body.nomeProfessor)
})

// ALTERAÇÃO DE DADOS
app.put('/professores', (req, res) => {
    console.log(req.body) 
    res.send('A requisição PUT para professores/ chegou: '+req.body.codigo)
})

// EXCLUSÃO DE DADOS
app.delete('/professores', (req, res) => {
    console.log(req.body) 
    res.send('A requisição DELETE para professores/ chegou: '+req.body.codigo)
})
*/

// CURSOS
/*
app.get('/cursos', (req, res) => {
    //carrega o arquivo cursos.json
    const cursos = require('./public/cursos.json') 

    //envia o arquivo JSON como resposta
    res.json(cursos)
})

// INCLUSÃO DE DADOS
app.post('/cursos', (req, res) => {
    console.log(req.body)
    res.send('A requisição POST para cursos/ chegou '+req.body.nomeCurso)
})

// ALTERAÇÃO DE DADOS
app.put('/cursos', (req, res) => {
    console.log(req.body) 
    res.send('A requisição PUT para cursos/ chegou '+req.body.codigo)
})

// EXCLUSÃO DE DADOS
app.delete('/cursos', (req, res) => {
    console.log(req.body) 
    res.send('A requisição DELETE para cursos/ chegou '+req.body.codigo)
})
*/

app.listen(porta, () => {
    console.log(`Aplicação rodando na porta ${porta}`);
});
