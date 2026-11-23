let user = {
    firstName: "John",
    lastName: "Doe",
}

// console.log(user);

// user.firstName = "Ivan";
// console.log(user);
//
// for (let key in user){
//     console.log(key);
// }

Object.defineProperty(
    user,
    'id',
    {
        value: 100111,
        writable: false,
        enumerable: false,
        configurable: false,
    }
)

console.log(user);
user.id = 999;
console.log(user);
for (let key in user) {
    console.log(key);
}

Object.defineProperty(
    user,
    'id',
    {
        value: 999999,
        writable: true,
        enumerable: false,
    }
)

console.log(user);