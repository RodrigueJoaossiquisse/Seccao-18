// nao funciona com a cabeca fria devo fazer funcionar tudo me viajou 169 - 170

// function verificarDisponibilidade(quartos,ocupados){
   //  let res = quartos - ocupdos

    // console.log("Disponiveis: "+res)
// }
// let quartos = 20
// let ocupdos = 5
// verificarDisponibilidade (quartos, ocupados)


// orientado a objectos
// const hotel = {
    // quartos: 20,
    // ocupados: 10,
    // verificarDisponibilidade: function(){
        // let res this.quartos - this.ocupados
    // return"disponivel:"+res
// }
// }
// hotel.ocupados = 25
// hotel['quartos'] = 30
// console.log(hotel.quartos)

class hotel{
    constructor(){
        this.quartos = 20
        this.ocupados = 10
        console.log("executou primeiro")
    }
}
const hotel = new hotel()
console.log(hotel.quartos) // coloquei isto e nao funciona edjooo kkkk o incrivel e que nao tem uma linha vermelha indicando o erro