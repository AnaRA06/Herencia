class Vehiculo {
    constructor(marca, modelo) {
        this._marca = marca;
        this._modelo = modelo;
        this._enMarcha = false;
        this._acelerando = false;
    }
    
    get modelo() {
        return this._modelo;
    }
    get marca() {
        return this._marca;
    }
    get enMarcha() {
        return this._enMarcha;
    }
    
    encender() {
        if(!this._enMarcha) {
            this._enMarcha == true;
        }
    }
    apagar() {
        if(this._enMarcha) {
            this._enMarcha == false;
            this._acelerando == false;
        }
    }
    acelerar() {
        if(this._enMarcha) {
            this._acelerando == true;
        }
    }
    frenar() {
        if(this._acelerando) {
            this._acelerando == false;
        }
    }
    info() {
        return 'Vehículo:' + this._marca + ' ' + this._modelo + (',') + ' Encendido:' + (this._enMarcha?'Si':'No') + (',') + ' Acelerando:' + (this._acelerando?'Si':'No');
    }
}
let miCoche = new Vehiculo('Renault', 'Oroch');
console.log(miCoche.info());

class Motocicleta extends Vehiculo {
    constructor(marca, modelo, cilindros) {
        super(marca, modelo);
        this._cilindros = cilindros;
        this._caballito = false;
    }
    get cilindros() {
        return this._cilindros;
    }
    
    hacerCaballito() {
        if(this._acelerando) {
            this._caballito == true;
        }
    }
    frenar() {
        super.frenar();
        this._caballito == false;
    }
    apagar() {
        super.apagar();
        this._caballito == false;
    }
    info() {
        return super.info() + (',') + ' Caballito:' + (this._caballito?'Si':'No') + (',') + ' Cilindros:' + this._cilindros;
    }
}
let miMoto = new Motocicleta('Honda', 'X', 1100);
console.log(miMoto.info());

// class elevador
class Elevador {
    constructor(pisos) {
        this._pisos = pisos;
        this._pisoActual = 1;
        this._estadoPuerta = false;
    }
    
    get pisos() {
        return this._pisos;
    }
    get pisoActual() {
        return this._pisoActual;
    }
    get estadoPuerta() {
        return this._estadoPuerta;
    }
    
    _subir() {
        if (this._pisoActual<this._pisos && !this._estadoPuerta)
            this._pisoActual++;
    }
    _bajar() {
        this._pisoActual--;
    }
    
    abrirPuerta() {
        if (!this._estadoPuerta) {
            this._estadoPuerta = true;
            console.log('La puerta se abrió')
        }
    }
    cerrarPuerta() {
        if (this._estadoPuerta) {
            this._estadoPuerta = false;
            console.log('La puerta se cerró')
        }
    }
    mover(piso) {
        this.cerrarPuerta();
        if (!this._estadoPuerta) {
            if (piso <= this._pisos) {
                while(piso != this._pisoActual) {
                    if (this._pisoActual > piso) {
                        this._bajar();
                        console.log('Bajó a: ' + this    ._pisoActual);
                    } else if (this._pisoActual < piso) {
                        this._subir();
                        console.log('Subió a: ' + this._pisoActual);
                    }
                }
                console.log('Has llegado a tu destino');
                this._pisoActual = piso;
            }
        }
        this.abrirPuerta();
    }
}
let e1 = new Elevador(10);
e1.abrirPuerta();
e1.mover(9);
e1.mover(7);
e1.cerrarPuerta();