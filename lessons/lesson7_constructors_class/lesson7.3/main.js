// class User {
//
//
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
//
//     static greeting() {
//         return `hello my name is ${this.name}`;
//     }
// }
//
// // let user = new User('Yura', 26);
// // console.log(user);
// //
// // console.log(user.greeting());
//
// console.log(User.greeting());

// class User {
//
//     constructor(username, age) {
//         this.username = username;
//         this.age = age;
//     }
//     work(){
//         return `work in process`;
//     }
// }
//
// class Customer extends User {
//
//     constructor(username, age, password) {
//         super(username, age);
//         this.password = password;
//     }
//     work() {
//         return super.work();
//     }
// }
//
// let customer = new Customer('vasya',25,'234');
// console.log(customer);
// console.log(customer.work());

function User(name, age) {
    this.name = name;
    this.age = age;
}

function Customer(name, age, password) {
    User.apply(this, arguments);
    this.password = password;
}
let customer = new Customer('Vasya',33,123456);
console.log(customer);








