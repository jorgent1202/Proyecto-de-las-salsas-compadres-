//Función hecha para calcular el valor de una salsa a partir del costo por cantidad de producto y la cantidad de producto necesaria.  
function calcularCostoPorcionsalsa170(event){
        event.preventDefault(); // Evita que el formulario se envíe y recargue la página
        let precioChileArbol = document.getElementById("precio-chile-arbol").value;
        let gramosChileArbol = document.getElementById("kilogramos-chile-arbol").value;
        let costoChileArbol = precioChileArbol * gramosChileArbol;
        let precioAjo = document.getElementById("precio-ajo").value;
        let gramosAjo = document.getElementById("kilogramos-ajo").value;  
        let costoAjo = precioAjo * gramosAjo;
        let precioCebolla = document.getElementById("precio-cebolla").value;
        let gramosCebolla = document.getElementById("kilogramos-cebolla").value;
        let costoCebolla = precioCebolla * gramosCebolla;
        let precioJitomate = document.getElementById("precio-jitomate").value;
        let gramosJitomate = document.getElementById("kilogramos-jitomate").value;
        let costoJitomate = precioJitomate * gramosJitomate;
        let precioChileMorita = document.getElementById("precio-chile-morita").value;
        let gramosChileMorita = document.getElementById("kilogramos-chile-morita").value;
        let costoChileMorita = precioChileMorita * gramosChileMorita;
        let precioAceite = document.getElementById("precio-aceite").value;
        let gramosAceite = document.getElementById("kilogramos-aceite").value;
        let costoAceite = precioAceite * gramosAceite;
        let precioSal = document.getElementById("precio-sal").value;
        let gramosSal = document.getElementById("kilogramos-sal").value;
        let costoSal = precioSal * gramosSal;
        let precioCaldoPollo = document.getElementById("precio-caldo-pollo").value;
        let gramosCaldoPollo = document.getElementById("kilogramos-caldo-pollo").value;
        let costoCaldoPollo = precioCaldoPollo * gramosCaldoPollo;
        let precioVinagre = document.getElementById("precio-vinagre").value;
        let gramosVinagre = document.getElementById("kilogramos-vinagre").value;
        let costoVinagre = precioVinagre * gramosVinagre;
        let precioAgua = document.getElementById("precio-agua").value;
        let gramosAgua = document.getElementById("kilogramos-agua").value;
        let costoAgua = precioAgua * gramosAgua;
        let botellasNecesarias = document.getElementById("botellas-necesarias").value;
        let precioBotella = document.getElementById("precio-botella").value * botellasNecesarias;
        let costoTotal = costoChileArbol + costoAjo + costoCebolla + costoJitomate + costoChileMorita + costoAceite + costoSal + costoCaldoPollo + costoVinagre + costoAgua + parseFloat(precioBotella);
        document.getElementById("resultado-salsa").innerHTML = "El costo total de la porción de salsa es: $" + costoTotal.toFixed(2);
}
//Función hecha para calcular el valor de la salsa de 350 ml a partir del costo por cantidad de producto y la cantidad de producto necesaria.
function calcularCostoPorcionsalsa350(event){
        event.preventDefault(); // Evita que el formulario se envíe y recargue la página
        let precioChileArbol = document.getElementById("precio-chile-arbol350").value;
        let gramosChileArbol = document.getElementById("kilogramos-chile-arbol350").value;
        let costoChileArbol = precioChileArbol * gramosChileArbol;
        let precioAjo = document.getElementById("precio-ajo350").value;
        let gramosAjo = document.getElementById("kilogramos-ajo350").value;  
        let costoAjo = precioAjo * gramosAjo;
        let precioCebolla = document.getElementById("precio-cebolla350").value;
        let gramosCebolla = document.getElementById("kilogramos-cebolla350").value;
        let costoCebolla = precioCebolla * gramosCebolla;
        let precioJitomate = document.getElementById("precio-jitomate350").value;
        let gramosJitomate = document.getElementById("kilogramos-jitomate350").value;
        let costoJitomate = precioJitomate * gramosJitomate;
        let precioChileMorita = document.getElementById("precio-chile-morita350").value;
        let gramosChileMorita = document.getElementById("kilogramos-chile-morita350").value;
        let costoChileMorita = precioChileMorita * gramosChileMorita;
        let precioAceite = document.getElementById("precio-aceite350").value;
        let gramosAceite = document.getElementById("kilogramos-aceite350").value;
        let costoAceite = precioAceite * gramosAceite;
        let precioSal = document.getElementById("precio-sal350").value;
        let gramosSal = document.getElementById("kilogramos-sal350").value;
        let costoSal = precioSal * gramosSal;
        let precioCaldoPollo = document.getElementById("precio-caldo-pollo350").value;
        let gramosCaldoPollo = document.getElementById("kilogramos-caldo-pollo350").value;
        let costoCaldoPollo = precioCaldoPollo * gramosCaldoPollo;
        let precioVinagre = document.getElementById("precio-vinagre350").value;
        let gramosVinagre = document.getElementById("kilogramos-vinagre350").value;
        let costoVinagre = precioVinagre * gramosVinagre;
        let precioAgua = document.getElementById("precio-agua350").value;
        let gramosAgua = document.getElementById("kilogramos-agua350").value;
        let costoAgua = precioAgua * gramosAgua;
        let botellasNecesarias = document.getElementById("botellas-necesarias350").value;
        let precioBotella = document.getElementById("precio-botella350").value * botellasNecesarias;
        let costoTotal = costoChileArbol + costoAjo + costoCebolla + costoJitomate + costoChileMorita + costoAceite + costoSal + costoCaldoPollo + costoVinagre + costoAgua + parseFloat(precioBotella);
        document.getElementById("resultado-salsa350").innerHTML = "El costo total de la porción de salsa es: $" + costoTotal.toFixed(2);
}
//Función hecha para calcular el valor de la salsa matcha a partir del costo por cantidad de producto y la cantidad de producto necesaria.
function calcularCostoPorcionMatcha(event){
        event.preventDefault(); // Evita que el formulario se envíe y recargue la página
        let precioChileArbol = document.getElementById("precio-chile-arbolMatcha").value;
        let gramosChileArbol = document.getElementById("kilogramos-chile-arbolMatcha").value;
        let costoChileArbol = precioChileArbol * gramosChileArbol;
        let precioAjo = document.getElementById("precio-ajoMatcha").value;
        let gramosAjo = document.getElementById("kilogramos-ajoMatcha").value;
        let costoAjo = precioAjo * gramosAjo;
        let precioCebolla = document.getElementById("precio-cebollaMatcha").value;
        let gramosCebolla = document.getElementById("kilogramos-cebollaMatcha").value;
        let costoCebolla = precioCebolla * gramosCebolla;
        let precioJitomate = document.getElementById("precio-jitomateMatcha").value;
        let gramosJitomate = document.getElementById("kilogramos-jitomateMatcha").value;
        let costoJitomate = precioJitomate * gramosJitomate;
        let precioChileMorita = document.getElementById("precio-chile-moritaMatcha").value;
        let gramosChileMorita = document.getElementById("kilogramos-chile-moritaMatcha").value;
        let costoChileMorita = precioChileMorita * gramosChileMorita;
        let precioAceite = document.getElementById("precio-aceiteMatcha").value;
        let gramosAceite = document.getElementById("kilogramos-aceiteMatcha").value;
        let costoAceite = precioAceite * gramosAceite;
        let precioSal = document.getElementById("precio-salMatcha").value;
        let gramosSal = document.getElementById("kilogramos-salMatcha").value;
        let costoSal = precioSal * gramosSal;
        let precioCaldoPollo = document.getElementById("precio-caldo-polloMatcha").value;
        let gramosCaldoPollo = document.getElementById("kilogramos-caldo-polloMatcha").value;
        let costoCaldoPollo = precioCaldoPollo * gramosCaldoPollo;
        let precioVinagre = document.getElementById("precio-vinagreMatcha").value;
        let gramosVinagre = document.getElementById("kilogramos-vinagreMatcha").value;
        let costoVinagre = precioVinagre * gramosVinagre;
        let precioAgua = document.getElementById("precio-aguaMatcha").value;
        let gramosAgua = document.getElementById("kilogramos-aguaMatcha").value;
        let costoAgua = precioAgua * gramosAgua;
        let botellasNecesarias = document.getElementById("botellas-necesariasMatcha").value;
        let precioBotella = document.getElementById("precio-botellaMatcha").value * botellasNecesarias;
        let costoTotal = costoChileArbol + costoAjo + costoCebolla + costoJitomate + costoChileMorita + costoAceite + costoSal + costoCaldoPollo + costoVinagre + costoAgua + parseFloat(precioBotella);
        document.getElementById("resultado-salsaMatcha").innerHTML = "El costo total de la porción de salsa es: $" + costoTotal.toFixed(2);
}
// Código escrito para crear el carrusel donde se muestran los productos de la marca.
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const pista = document.querySelector(".pista");
if (anterior !== null && siguiente !== null && pista !== null){
        let posicionActual = 0;
        siguiente.addEventListener("click", function(){
                if (posicionActual < 2){
                        posicionActual++;
                        console.log(posicionActual);
                } else {
                        posicionActual = 0
        }
        pista.style.transform = `translateX(${posicionActual * -100}%)`
});
anterior.addEventListener("click", function(){
        if (posicionActual > 0){
                        posicionActual--;
                        console.log(posicionActual);
        }
        else {
                        posicionActual = 2
        }
        pista.style.transform = `translateX(${posicionActual * -100}%)`;
});
}
//Código escrito para realizar la función del inventario. 
function agregarInsumo(idInput, idStock) {
        let inputNuevas = document.getElementById(idInput).value;
        let cantidadAAgregar = parseFloat(inputNuevas);
        if (isNaN(cantidadAAgregar) || cantidadAAgregar === 0) {
        alert("Por favor, ingresa una cantidad válida (positiva para sumar, negativa para restar).");
        return;
        }
let textoStockActual = document.getElementById(idStock).innerText; 
let stockActual = parseFloat(textoStockActual)
let nuevoStock = stockActual + cantidadAAgregar;
if (nuevoStock < 0){
        alert ("Operación denegada: no puedes restar más producto del que hay en existencia")
        return
}
document.getElementById(idStock).innerText = " " + nuevoStock;
document.getElementById(idInput).value = "";
localStorage.setItem(idStock, nuevoStock);
}
// Función para recuperar el inventario
function cargarInventario() {
    // Este ciclo revisa cada ID de la lista uno por uno
    for (let i = 0; i < localStorage.length; i++) {
        let id = localStorage.key(i);
        let valorGuardado = localStorage.getItem(id);
        // Si encuentra un valor numérico en la memoria, actualiza el HTML
        let elementoEnPantalla = document.getElementById(id);
        if (valorGuardado !== null && elementoEnPantalla !== null) {
            elementoEnPantalla.innerText = valorGuardado;
        }
}
}
// Le decimos al navegador que ejecute esta función automáticamente al abrir la página
window.onload = cargarInventario;