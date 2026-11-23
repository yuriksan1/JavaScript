// let name = 'vasya';
// let age = 25;
//
// let user = {
//     name,
//     age,
//     foo(){
//         console.log(this);
//     }
// }
// console.log(user);
// user.foo();

// let user = {
//     name: 'vasya',
//     age: 31,
//     foo() {
//         console.log('Hi Yura');
//     }
// }
//
// let {foo,age,name} = user;
// console.log(name);
// console.log(age);
// foo();
//
// function asd({name}){
//     console.log(name);
// }
//
// asd({a:"qwertyu",name:'Ivan'});

// let name = 'vasya';
// let age = 5;
//
// let user = {
//     name,
//     age,
//     foo() {
//         console.log(this);
//     },
//     wife: {
//         name: 'Anna'
//     }
// }
// console.log(user);
// user.foo();
//
// let {name: userName, age: userAge, wife: {name: wifeName},wife} = user;
// console.log(userName, userAge);
// console.log(wifeName);
// console.log(wife);

// let [a, ,c] = [11,22,33];
// console.log(a, c);

let users = [
    {name: 'vasya', age: 31, status: false},
    {name: 'petya', age: 30, status: true},
    {name: 'kolya', age: 29, status: true},
    {name: 'olya', age: 28, status: false},
    {name: 'max', age: 30, status: true},
    {name: 'anya', age: 31, status: false},
    {name: 'oleg', age: 28, status: false},
    {name: 'andrey', age: 29, status: true},
    {name: 'masha', age: 30, status: true},
    {name: 'olya', age: 31, status: false},
    {name: 'max', age: 31, status: true}
];

let [{name, age, status},user2] = users;
console.log(name);
console.log(age);
console.log(status);
console.log(user2);














