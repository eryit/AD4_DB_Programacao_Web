const express = require('express')
const router = express.Router()
const professorController = require('../controllers/professorController')

router.get('/', professorController.getProfessores)

router.get('/:id', professorController.getProfessor)

router.post('/', professorController.insereProfessor)

router.put('/:id', professorController.updateProfessor)

router.delete('/:id', professorController.deleteProfessor)


/*
const professores = require('../public/professores.json')
router.get('/', (req, res) => {
    //carrega o arquivo professores.json

    //envia o arquivo JSON como resposta
    res.json(professores)
})

router.get('/:codigo', (req, res) => {
    const professor = professores[req.params.codigo]
    res.json(professor)
})

router.post('/', (req, res) => {
    console.log(req.body)
    res.send('A requisição POST para professores/ chegou '+req.body.nomeProfessor)
})

router.put('/:codigo', (req, res) => {
    console.log(req.body)
    res.send('A requisição PUT para professores/ chegou '+req.params.codigo)
})

router.delete('/:codigo', (req, res) => {
    console.log(req.body)
    res.send('A requisição DELETE para professores/ chegou '+req.params.codigo)
})
*/


module.exports = router