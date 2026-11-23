// function User(name, age, status) {
//     this.name = name;
//     this.age = age;
//     this.status = status;
// }
//
// let user1 = new User("John", 22, false);
// console.log(user1);
// let user2 = new User("Yura", 26, true);
// console.log(user2);

// function User(name, age, status, wife) {
//     this.name = name;
//     this.age = age;
//     this.status = status;
//     this.wife = wife;
// }
//
// let user3 = new User("John Doe", 60,false,"Katrin");
// console.log(user3);

function User(name, age, status, wifeName, wifeAge){
    this.name = name;
    this.age = age;
    this.status = status;
    this.wife = {name: wifeName, age: wifeAge}
    this.greeting = function () {
        console.log("Hello World.");
    }
}
let user4 = new User("Java",22,false,"Olya",30);
console.log(user4);
user4.greeting();









