class ServiceCalculadora{

    Adicao(num1,num2){
        if(isNaN(num1,num2)){
            throw new Error("digite um numero valido")
        }
        return num1+num2 
    }

    Subtracao(num1,num2){
        if(isNaN(num1,num2)){
            throw new Error("digite um numero valido")
        }
        return num1-num2
    }
    Multiplicacao(num1,num2){
        if(isNaN(num1,num2)){
            throw new Error("digite um numero valido")
        }
        return num1*num2
    }
    Divisao(num1,num2){
        if(isNaN(num1,num2)){
            throw new Error("digite um numero valido")
        }
        return num1/num2
    }
    Potenciacao(num1,num2){
        if(isNaN(num1,num2)){
            throw new Error("digite um numero valido")
        }
        return num1**num2
    }
    Raiz(num1){
        if(isNaN(num1)){
            throw new Error("digite um numero valido")
        }
        return num1**0.5
    }
}

export default new ServiceCalculadora()