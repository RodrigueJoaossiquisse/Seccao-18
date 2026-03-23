// Pilares da Orientacao de Objectos - Abstracao ''' isto tambem nao funciona

 /*
 class carro {
constructor(){
    this.marca="Toyota"
    this.modelo="landcruser",
    this.motor="1hz 4.5 turbo Diesel"
    this.trasmicao="manual"
    this.cor="Preta"
    this.matricula="Rodrigues-GP"

}
}
const carro = new carro ()
carro.modelo = "landcruser"
console.log(carro.modelo)

const carro2 = new carro ()

 */
 // loja virtual
 class produto {
    constructor() {
        //roupas
        this.tamanho = "M",
        this.cor = "vermelho",
        this.preco = "45,90" //qundo dou virgula da linha vermelha

        // eletronicos
        this.altura = "50cm",
         this.largura = "30cm"



    }
 }