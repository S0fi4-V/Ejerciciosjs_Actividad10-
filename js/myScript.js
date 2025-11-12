//Clase
class Conversion {
    constructor(c) {
        this.cantidad = c;
     

    }

    calcularConvDolar() {
        const conversionDolar = this.cantidad * 0.054;
        return conversionDolar.toFixed(2);
        
    }

    calcularConvEuro() {
        const conversionEuro = this.cantidad * 0.047;
        return conversionEuro.toFixed(2);
    }

    calcularConvLibra(){
    const conversionLibra = this.cantidad * 0.041;
    return conversionLibra.toFixed(2);
    }

    calcularConvYen(){
       const conversionYen = this.cantidad * 8.39; 
       return conversionYen.toFixed(2);
    }

    calcularConvFranco(){
        const conversionFranco = this.cantidad * 0.044;
        return conversionFranco.toFixed(2);
    }



obtenerResumen(){
    const conversionD = this.calcularConvDolar();
    const conversionE = this.calcularConvEuro();
    const conversionL = this.calcularConvLibra();
    const conversionY = this.calcularConvYen();
    const conversionF = this.calcularConvFranco();

    return `Cantidad en Pesos:<strong>$ ${this.cantidad}</strong> <br> <br>
                Conversion a Dolares:<strong> USD </strong> ${conversionD} <br>
                Conversión a Euros: <strong>€</strong> ${ conversionE} <br>
                conversion a Libras:<strong> £ </strong>  ${conversionL} <br>
                conversion a Yen: <strong>  ¥  </strong> ${conversionY} <br>
                conversion a Franco: <strong> CHF  </strong>${conversionF} <br>`;
}
}

document.getElementById('forma').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const cantidad = parseFloat(document.getElementById('cantidad').value);
    const dinero=cantidad;
    const dolar=0;
    const euro=0;
    const libra=0;
    const yen=0;
    const franco=0;

    const objConversion = new Conversion (dinero, dolar, euro, libra, yen, franco);

    document.getElementById('resumen').innerHTML = objConversion.obtenerResumen();

})