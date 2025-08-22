// CONTAR HASTA 10
function countToTen()
{
    let countToTenResult = "";
    for(let countToTenCounter = 1; countToTenCounter <=10; countToTenCounter++)
    {
        countToTenResult += `Contador = ${countToTenCounter} <br>`;
    }
    return countToTenResult;
}

document.getElementById('result1').innerHTML = countToTen();

// LISTAR LAS PROPIEDADES DE UN OBJETO
function objectProperties()
{
    let objectPropertiesResult = "";
    let person = 
    {
        name: 'Juan',
        age: 30,
        city: 'Madrid',
    };

    for(let property in person)
    {
        objectPropertiesResult += `${property} : ${person[property]} <br>`;
    }
    return objectPropertiesResult;
}

document.getElementById('result2').innerHTML = objectProperties();

// CONTAR LOS ELEMENTOS IGUALES A UN VALOR
function equalArrayElements(elements, repeatNumber)
{
    let equalArrayElementsCounter = 1;
    let equalArrayElementsResult = "";
    for (let equalArrayElementsValue of elements)
    {
        if (equalArrayElementsValue === repeatNumber)
        {
            equalArrayElementsResult = `${repeatNumber} se repite ${equalArrayElementsCounter} veces en el arreglo <br>`;
            equalArrayElementsCounter++;
        }
    }
    return equalArrayElementsResult;
}

document.getElementById('result3').innerHTML = equalArrayElements([0, 20, 30, 2, 5, 6, 8, 20, 3, 5, 20, 50, 30, 20, 22, 20, 100], 20);

// BÚSQUEDA DE USUARIO POR NOMBRE
function userSearch(usersDatabase, userToFind)
{
    let userSearchResult = "";
    for(let usersInformation in usersDatabase)
    {
        if (usersDatabase[usersInformation].name === userToFind.toLowerCase())
        {
            userSearchResult = `El correo de ${usersDatabase[usersInformation].name.charAt(0).toUpperCase()}${usersDatabase[usersInformation].name.slice(1)} es: ${usersDatabase[usersInformation].email}`;
        }
    }
    return userSearchResult;
}

let usersStatement = [
    {name: 'juan', email: 'juan@gmail.com'},
    {name: 'ana', email: 'ana@gmail.com'}, 
    {name: 'luis', email: 'luis@gmail.com'}, 
    {name: 'sofia', email: 'sofia@gmail.com'}, 
    {name: 'julia', email: 'julia@gmail.com'}
];

document.getElementById('result4').innerHTML = userSearch(usersStatement, "Ana");

// LISTADO DE PRODUCTOS DISPONIBLES
function availableProducts(productsDatabase)
{
    let availableProductsResult = ""; 
    availableProductsResult += `Los productos disponibles son: <br>`;
    for(let productsInformation of productsDatabase)
    {
        if(productsInformation.availability > 0)
        {
            availableProductsResult += ` ${productsInformation.name} de $${productsInformation.price} c/u<br>`;
        }
    }
    return availableProductsResult;
}

let productsStatement = [
    {name: 'escobas', price: 10, availability: 0},
    {name: 'recogedores', price: 20, availability: 10}, 
    {name: 'cloro', price: 15, availability: 5}, 
    {name: 'trapeadores', price: 8, availability: 3}, 
    {name: 'estropajos', price: 3, availability: 0}
];

document.getElementById('result5').innerHTML = availableProducts(productsStatement);

// ACUMULACIÓN DE MONTO TOTAL DE COMPRAS
function totalAmountPurchases(productsPrices)
{
    let totalAmountPurchasesResult = "";
    let totalAmountPurchasesSum = 0;
    for (let totalAmountPurchasesValue of productsPrices)
    {
        totalAmountPurchasesSum += totalAmountPurchasesValue;
    }
    totalAmountPurchasesResult = `El monto toral de compras es de: $${totalAmountPurchasesSum}`;
    return totalAmountPurchasesResult;
}

document.getElementById('result6').innerHTML = totalAmountPurchases([10, 15, 1, 3, 3, 4, 10, 5, 2, 10, 25, 15, 10, 11, 10, 50]);

// GENERACIÓN DE LISTA DE TAREAS PENDIENTES
function pendingTasks(pendingTasksDatabase)
{
    let pendingTasksResult = "";
    pendingTasksResult = `Las tareas pendientes son: <br>`;
    for(let pendingTasksInformation in pendingTasksDatabase)
    {
        if (pendingTasksDatabase[pendingTasksInformation].taskStatus === "pendiente")
        {
            pendingTasksResult += `${pendingTasksDatabase[pendingTasksInformation].taskName} <br>`;
        }
    }
    return pendingTasksResult;
}

let tasksStatement = [
    {taskName: 'comprar tortillas', taskStatus: 'listo'},
    {taskName: 'tirar la basura', taskStatus: 'pendiente'}, 
    {taskName: 'pagar la luz', taskStatus: 'pendiente'}, 
    {taskName: 'ir al banco', taskStatus: 'listo'}, 
    {taskName: 'contestar correos electrónicos', taskStatus: 'pendiente'}
];

document.getElementById('result7').innerHTML = pendingTasks(tasksStatement);

// FILTRAR PRODUCTOS POR PRECIO
function productPrices(productPricesDatabase, productPriceReference)
{
    let productPricesResult = ""; 
    productPricesResult += `Los productos que tienen un costo menor a $${productPriceReference} son: <br>`;
    for(let productPricesInformation of productPricesDatabase)
    {
        if(productPricesInformation.price < productPriceReference)
        {
            productPricesResult += ` ${productPricesInformation.name} de $${productPricesInformation.price} c/u<br>`;
        }
    }
    return productPricesResult;
}

let productPricesStatement = [
    {name: 'playeras', price: 50},
    {name: 'pantalones', price: 80}, 
    {name: 'camisas', price: 100}, 
    {name: 'corbatas', price: 70}, 
    {name: 'trajes', price: 200}
];

document.getElementById('result8').innerHTML = productPrices(productPricesStatement, 100);