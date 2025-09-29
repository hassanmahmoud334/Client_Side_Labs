// 1- Write a function that greets a user, using a default parameter for the name.

function sayHi(greet, name = "hassan"){
    return `${greet} ${name}`
}
console.log(sayHi("halo","ahmed"))
console.log(sayHi("halo"))
// 2- Write a function that calculates the total price with a default tax rate parameter.
function calcTotalSalary(price, tax=0.14){
    return price * tax +price 
}
console.log(calcTotalSalary(1000))

// 3- Write a function that creates a user object, using a default role parameter.
function createUser(name, age, role = "admin"){
    return {name, age, role}
}
console.log(createUser("hassan","25"))
// 4- Write a function that multiplies any number of arguments using the rest operator.
function multi(...x){
    return x.reduce((acc, num) => acc * num,1)
}
console.log(multi(1,2,3,4))

// 5- Write a function that multiplies the first argument by the sum of all the rest using the rest operator.
function multiFirst(x, ...y){
    return x * y.reduce((acc, num) => acc + num)
}
console.log(multiFirst(1,2,3,4))
// 6- Write a function that takes a variable number of strings and returns them as a single array using the rest operator.
function transArray(...x){
    return x
}
console.log(transArray("hassan","mahmoud","Ahmed"))
// 7- Create a new array by combining two arrays using the spread operator.
const arr1 = ["hassan","mahmoud","Ahmed"]
const arr2 = ["hassan","mohamed"]
console.log([...arr1,...arr2])
// 8- Copy an array using the spread operator.
const arr3 = ["hassan","mahmoud","Ahmed"]
const arr4 = [...arr3]
arr3[0]= "test"
console.log(arr4)
// 9- Merge two objects into one using the spread operator.
obj1 = {
    name : "hassan",
    age : "25"
}
obj2 = {
    role : "admin"
}
console.log({...obj1, ...obj2})
// 10- Update a property in an object using the spread operator to create a new object.
obj3 = {
    name : "hassan",
    age : "25"
}
obj4 = {...obj3, gender: "Male"}
console.log(obj4)
// 11- Destructure an array to get the first and second elements into variables.
let arr5 = [1,2,3,4]
let [x, y] = arr5
console.log(x, y)
// 12- Destructure an array to get the first element and the rest into another array.
let arr6 = [1,2,3,4]
let [x2, ...y2] = arr6
console.log(x2, y2)
// 13- Destructure an object to extract two properties into variables.
obj5 = {
    name2 : "hassan",
    age2 : "25"
}
let {name2, age2} = obj5
console.log(name2,age2)
// 14- Destructure an object and rename the extracted properties.
obj6 = {
    name3 : "hassan",
    age3 : "25"
}
let {name3 : Name, age3 : Age } = obj6
console.log(Name,Age)
// 15- Write a function that takes an object as a parameter and uses destructuring in the parameter list to extract specific properties.
function greetUser({ name4, age4 }) {
    console.log(`Hello, ${name4}! You are ${age4} years old.`);
}
const user = {
    name4: "hassan",
    age4: 25,
    location: "Mansoura"
};
greetUser(user);