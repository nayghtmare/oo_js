function Celular(modelo, fabricante, cor, valor) {
    this.modelo = modelo;
    this.fabricante = fabricante;
    this.cor = cor;
    this.valor = valor;
}

Celular.prototype.getValor = function() {
    return this.valor;
};

Celular.prototype.setValor = function(valor) {
    if (typeof valor === 'number') {
        this.valor = valor;
    }
};

function CelularNovo(modelo, fabricante, cor, ano, valor, garantia) {
    Celular.call(this, modelo, fabricante, cor, valor);
    this.ano = ano;
    this.garantia = garantia;
}

CelularNovo.prototype = Object.create(Celular.prototype);
CelularNovo.prototype.constructor = CelularNovo;

CelularNovo.prototype.desconto = function() {
    const novoValor = this.getValor() * 0.9; // 10% de desconto
    this.setValor(novoValor);
};


function CelularUsado(modelo, fabricante, cor, ano, sistemaOperacional, valor) {

    Celular.call(this, modelo, fabricante, cor, valor);
    this.ano = ano;
    this.sistemaOperacional = sistemaOperacional;
}

CelularUsado.prototype = Object.create(Celular.prototype);
CelularUsado.prototype.constructor = CelularUsado;

CelularUsado.prototype.desconto = function() {
    const novoValor = this.getValor() * 0.85; // 15% de desconto
    this.setValor(novoValor);
};


const celular1 = new CelularNovo('iPhone 15', 'Apple', 'Preto', 2023, 7200, '1 ano');
const celular2 = new CelularNovo('Galaxy S24', 'Samsung', 'Prata', 2024, 6800, '1 ano');
const celular3 = new CelularUsado('Moto G10', 'Motorola', 'Azul', 2021, 'Android', 850);

console.log(celular1);
celular1.desconto();
console.log('Novo valor celular1:', celular1.getValor());

console.log(celular2);

console.log(celular3);
celular3.desconto();
console.log('Novo valor celular3:', celular3.getValor());
