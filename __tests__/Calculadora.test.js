import {describe, it, expect} from "@jest/globals"
import ServiceCalculadora from "../src/service/Calculadora.js"

describe ("Testando Adição", () => {

    it("Testando soma de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Adicao(1,2)
        expect(adc).toBe(3)
    })

    it("Testando soma de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Adicao(-1,-2)
        expect(adc).toBe(-3)
    })

    it("Testando soma de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Adicao(1.5,2.5)
        expect(adc).toBe(4)
    })

    it("Testando soma de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Adicao(-1.5,-2.5)
        expect(adc).toBe(-4)
    })
    
    it("Testando soma de numeros positivo com zero", () => {
        const adc = ServiceCalculadora.Adicao(1, 0)
        expect(adc).toBe(1)
    })

    it("Testando soma de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Adicao(222222, 444444)
        expect(adc).toBe(666666)
    })


})

describe ("Testando Subtração", () => {

    it("Testando Subtração de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Subtracao(1,2)
        expect(adc).toBe(-1)
    })

    it("Testando Subtração de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Subtracao(-1,-2)
        expect(adc).toBe(1)
    })

    it("Testando Subtração de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Subtracao(1.5,2.5)
        expect(adc).toBe(-1)
    })

    it("Testando Subtração de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Subtracao(-1.5,-2.5)
        expect(adc).toBe(1)
    })
    
    it("Testando Subtração de numeros positivo com zero", () => {
        const adc = ServiceCalculadora.Subtracao(1, 0)
        expect(adc).toBe(1)
    })

    it("Testando Subtração de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Subtracao(222222, 444444)
        expect(adc).toBe(-222222)
    })


})
describe ("Testando Multiplcação", () => {

    it("Testando multiplicação de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Multiplicacao(3,2)
        expect(adc).toBe(6)
    })

    it("Testando multiplicação de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Multiplicacao(-3,-2)
        expect(adc).toBe(6)
    })

    it("Testando multiplicação de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Multiplicacao(1.5,2.5)
        expect(adc).toBe(3.75)
    })

    it("Testando multiplicação de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Multiplicacao(-1.5,-2.5)
        expect(adc).toBe(3.75)
    })
    
    it("Testando multiplicação de numeros positivo com zero", () => {
        const adc = ServiceCalculadora.Multiplicacao(3, 0)
        expect(adc).toBe(0)
    })

    it("Testando multiplicação de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Multiplicacao(222222, 444444)
        expect(adc).toBe(98765234568)
    })


})
describe ("Testando Divisao", () => {

    it("Testando divisao de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Divisao(10,2)
        expect(adc).toBe(5)
    })

    it("Testando divisao de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Divisao(-10,-2)
        expect(adc).toBe(5)
    })

    it("Testando divisao de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Divisao(1.5,2.5)
        expect(adc).toBe(0.6)
    })

    it("Testando divisao de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Divisao(-1.5,-2.5)
        expect(adc).toBe(0.6)
    })
    
    it("Testando divisao de numeros positivo com zero", () => {
        const adc = ServiceCalculadora.Divisao(10, 0)
        expect(adc).toBe(Infinity)
    })

    it("Testando divisao de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Divisao(222222, 444444)
        expect(adc).toBe(0.5)
    })


})

describe ("Testando Potenciação", () => {

    it("Testando potenciação de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Potenciacao(10,2)
        expect(adc).toBe(100)
    })

    it("Testando potenciação de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Potenciacao(-10,-2)
        expect(adc).toBe(0.01)
    })

    it("Testando potenciação de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Potenciacao(1.5,2.5)
        expect(adc).toBe(2.7556759606310753604719445840441)
    })

    it("Testando potenciação de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Potenciacao(-1.5,-2.5)
        expect(adc).toBe(NaN)
    })
    
    it("Testando potenciação de numeros positivo com zero", () => {
        const adc = ServiceCalculadora.Potenciacao(10, 0)
        expect(adc).toBe(1)
    })

    it("Testando potenciação de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Potenciacao(222222, 444444)
        expect(adc).toBe(Infinity)
    })


})
describe ("Testando Raiz quadrada", () => {

    it("Testando Raiz de numeros inteiros positivos", () => {
        const adc = ServiceCalculadora.Raiz(9)
        expect(adc).toBe(3)
    })

    it("Testando Raiz de numeros inteiros negativos", () => {
        const adc = ServiceCalculadora.Raiz(-9)
        expect(adc).toBe(NaN)
    })

    it("Testando Raiz de numeros decimais positivos", () => {
        const adc = ServiceCalculadora.Raiz(9.5)
        expect(adc).toBe(3.0822070014844882251250961907271)
    })

    it("Testando Raiz de numeros decimais negativos", () => {
        const adc = ServiceCalculadora.Raiz(-9.5)
        expect(adc).toBe(NaN)
    })
    
    it("Testando Raiz de zero", () => {
        const adc = ServiceCalculadora.Raiz(0)
        expect(adc).toBe(0)
    })

    it("Testando Raiz de numeros positivos grandes", () => {
        const adc = ServiceCalculadora.Raiz(222222)
        expect(adc).toBe(471.40428508871236182349309453105)
    })

})

