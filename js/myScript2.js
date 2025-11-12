class Calcular {
    constructor(p, a) {
        this.peso = p;
        this.altura = a;
    }

    calcularimc() {
        return (this.peso / (this.altura * this.altura)).toFixed(1);



    }

    categoria() {

        const imc = parseFloat(this.calcularimc());
        let categoria = '';
        let imagen = '';

        if (imc < 18.5) {
            categoria = 'Bajo Peso';
            imagen = 'assets/images/bajoP.jpg';
        } else if (imc < 24.9) {
            categoria = 'Normal';
            imagen = 'assets/images/normal.jpg';
        } else if (imc < 30) {
            categoria = 'Sobrepeso';
            imagen = 'assets/images/sobrepeso.jpg';
        } else if (imc < 40) {
            categoria = 'Obesidad';
            imagen = 'assets/images/obesidad.jpg';
        }

        return `Tu IMC es: ${imc} <br>
                Categoría: ${categoria} <br> <br>
                <img src="${imagen}" alt="${categoria}" width="200">`;

    }
}

document.getElementById('forma').addEventListener('submit', function (e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value) / 100;



    const objCalcular = new Calcular(peso, altura);

    document.getElementById('resumen').innerHTML = objCalcular.categoria();
})