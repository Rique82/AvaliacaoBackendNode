import express from "express"
import ControllerCalculadora from "../controller/Calculadora.js"

const router = express.Router()

router.post('/adic', ControllerCalculadora.Adicao)
router.post('/sub', ControllerCalculadora.Subtracao)
router.post('/mult', ControllerCalculadora.Multiplicacao)
router.post('/div', ControllerCalculadora.Divisao)
router.post('/pot', ControllerCalculadora.Potenciacao)
router.post('/raiz', ControllerCalculadora.Raiz)

router.get("/lista", ControllerCalculadora.ListaDeOperacoes)

export default router