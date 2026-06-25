const express = require('express')
const router = express.Router()
const cursoController = require('../controllers/cursoController')

router.get('/', cursoController.getCursos)

router.get('/:id', cursoController.getCurso)

router.post('/', cursoController.insereCurso)

router.put('/:id', cursoController.updateCurso)

router.delete('/:id', cursoController.deleteCurso)

/*
const cursos = require('../public/cursos.json')
router.get('/', (req, res) => {
    //carrega o arquivo cursos.json

    //envia o arquivo JSON como resposta
    res.json(cursos)
})

router.get('/:codigo', (req, res) => {
    const curso = cursos[req.params.codigo]
    res.json(curso)
})

router.post('/', (req, res) => {
    console.log(req.body)
    res.send('A requisição POST para cursos/ chegou '+req.body.nomeCurso)
})

router.put('/:codigo', (req, res) => {
    console.log(req.body)
    res.send('A requisição PUT para cursos/ chegou '+req.params.codigo)
})

router.delete('/:codigo', (req, res) => {
    console.log(req.body)
    res.send('A requisição DELETE para cursos/ chegou '+req.params.codigo)
})
*/

module.exports = router