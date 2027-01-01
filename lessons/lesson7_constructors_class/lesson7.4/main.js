// let now = new Date();
// console.log(now);
// console.log(now.getFullYear());
// console.log(now.getDay());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getSeconds());
// console.log(now.getMilliseconds());
// console.log(now.getTime());

// let date1 = new Date(1773426184531);
// let date1 = new Date("June 2 2020 12:22:44");
let date1 = new Date(1999, 0, 22, 12, 44, 33, 453);
console.log(date1);

date1.setDate(13);
console.log(date1);

let user = {
    id: 1,
    name: 'Vasya',
    bday: new Date(1773426184531)
}

console.log(user);