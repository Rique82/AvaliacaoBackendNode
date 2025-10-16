import ServiceCalculadora from '../service/Calculadora.js'

class ControllerCalculadora {

    Adicao(req,res){
        try {
            const num1 = req.body.Num1
            const num2 = req.body.Num2
            const Soma = ServiceCalculadora.Adicao(num1,num2)
            res.status(200).send({ num1, num2, Soma })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    Subtracao(req,res){
        try {
            const num1 = req.body.Num1
            const num2 = req.body.Num2
            const Subtracao = ServiceCalculadora.Subtracao(num1,num2)
            res.status(200).send({ num1, num2, Subtracao })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    Multiplicacao(req,res){
        try {
            const num1 = req.body.Num1
            const num2 = req.body.Num2
            const Multiplicacao = ServiceCalculadora.Multiplicacao(num1,num2)
            res.status(200).send({ num1, num2, Multiplicacao })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    Divisao(req,res){
        try {
            const num1 = req.body.Num1
            const num2 = req.body.Num2
            const Divisao = ServiceCalculadora.Divisao(num1,num2)
            res.status(200).send({ num1, num2, Divisao })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    Potenciacao(req,res){
        try {
            const num1 = req.body.Num1
            const num2 = req.body.Num2
            const Potenciacao = ServiceCalculadora.Potenciacao(num1,num2)
            res.status(200).send({ num1, num2, Potenciacao })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    Raiz(req,res){
        try {
            const num1 = req.body.Num1
            const Raiz = ServiceCalculadora.Raiz(num1)
            res.status(200).send({ num1, Raiz })
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

    ListaDeOperacoes = (req, res) => {
     res.status(200).send("Todas as operações estão nas rotas /adic = adição, /sub = subtração, /mult = multiplicação, /div = divisão, /pot = potenciação, /raiz = raiz quadrada")
     }
}

export default new ControllerCalculadora()