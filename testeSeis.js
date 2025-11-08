let agora = new Date()
let diaSem = agora.getDay()
/* 0 =DOMINGO
    1= SEGUNDA
    2= TERÇA
    3= QUARTA
    4= QUINTA
    5= SEXTA
    6 = SÁBADO
    */
   console.log(diaSem)
    switch(diaSem){
        case 0 :
            console.log('Domingo')
            break
            case 1:
                console.log('Segunda')
    }