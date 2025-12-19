
// Задание 1. Переменные + типы данных
// Время: ~10 минут
// Дан массив значений:
// const values = [10, "20", null, undefined, true, "JS", 0, false];
// Нужно:
// Посчитать количество значений каждого типа данных
// Результат вывести в виде объекта
// Формат результата:
// {
//   number: 2,
//   string: 2,
//   boolean: 2,
//   undefined: 1,
//   object: 1
// }

// ❗ Использовать typeof
//  ❗ Использовать цикл

const values = [10, "20", null, undefined, true, "JS", 0, false];

let numbers = 0
let strings = 0 
let booleans = 0
let undefineds = 0
let objects = 0
for(let i = 0; i < values.length ; i++){
        if( typeof values[i] === "string"){
            strings += 1
        } else if( typeof values[i] === "number"){
            numbers +=1
        } else if( typeof values[i] === "boolean" ){
            booleans +=1
        } else if( typeof values[i] === "undefined"){
            undefineds +=1
        } else if( typeof values[i] === "object"){
            objects+=1
        } 
}

const result = {
    number: numbers,
    string: strings,
     boolean:booleans,
     undefined: undefineds,
     object:objects,
}
// console.log(result)


// Задание 2. Методы массивов (map, filter, find)
// Время: ~15 минут
// Дан массив пользователей:
// const users = [
//   { id: 1, name: "Aibek", age: 17 },
//   { id: 2, name: "Dana", age: 22 },
//   { id: 3, name: "Timur", age: 19 },
//   { id: 4, name: "Alina", age: 16 },
// ];

// Нужно:
// Получить массив пользователей старше 18 лет
// Создать массив имён этих пользователей
// Найти первого пользователя, чей возраст больше 20
// Результаты вывести в консоль.


 const users = [
  { id: 1, name: "Aibek", age: 17 },
  { id: 2, name: "Dana", age: 22 },
  { id: 3, name: "Timur", age: 19 },
  { id: 4, name: "Alina", age: 16 },
]

const newArray = users.filter(user => user.age > 18 )
// console.log(newArray)
// console.log(newArray.map(user => user.name))
// console.log(newArray.find(user => user.age > 20))












// Задание 5. HTTP-запросы (FakeStore API)

// Время: ~15 минут
// Используя FakeStore API:
// https://fakestoreapi.com/products

// Нужно написать код, который:
// Отправляет GET-запрос к API с помощью fetch


// Получает список товаров


// Оставляет только товары:


// с ценой больше 100


// Создаёт массив объектов формата:


// {
//   title: "Product title",
//   price: 120
// }

// Выводит результат в консоль

 const app =  fetch('https://fakestoreapi.com/products')
  .then( res => res.json())
  .then( data => {
    if(data){
         const products = data
          console.log(products.filter(produc => produc.price > 100).map(product => product.title))
    }
  })
  .catch( err => {
        console.log(err)
  })

 
  