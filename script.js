// tarea 3: Lógica de Programación
let productos = [200, 150, 300, 120, 500] 
productos.splice(3,1)
productos.unshift(600)
let subProductos = productos.map(producto => producto + 3.5)
productos.forEach(prod => console.log(prod))
subProductos.forEach(prod => console.log(prod))
console.log(productos) // no es obligatorio es solo para que me lo muestre como array 
console.log(subProductos)// solo para que me muestre el resultado como array (comprobación )