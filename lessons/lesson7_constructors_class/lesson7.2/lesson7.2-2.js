// let user = new User('vasya',24);
// user.greeting = function (){
//     console.log('hello world');
// }
// console.log(user);
// user.greeting();
//
// let user2 = new User('olya',33);
// console.log(user2);

// console.log(User);

// User.prototype.greeting = function () {
//     return `hello my name is ${this.name}, and i am ${this.age}`;
// };
//
// let user = new User('Ira',16);
// console.log(user.greeting());

// let user = new User('Oleg', 11);
// user.greeting = function (msg) {
//     return `${msg} my name is ${this.name}`;
// }
// console.log(user.greeting('hi'));
//
// let user2 = new User('Ivan', 44);
// console.log(user.greeting.apply(user2,['olla']));

// console.log(user.greeting.call(user2, 'Привіт'));

let user = new User('vasya',31);
user.greeting = function (msg) {
    return `${msg} my name is ${this.name}`;
}
let user2 = new User('oleg',6);
let greetingCopy = user.greeting.bind(user2,'hello!!!');
console.log(greetingCopy());

















