let user = {
    name: "JavaScript",
    skills: ["java", "html"]
}

let userClone = {...user};
console.log(user === userClone);
console.log(user.skills === userClone.skills);

// let s = JSON.stringify(user);
// console.log(s);
let userJsonClone = JSON.stringify(user);
console.log(userJsonClone);

let parse = JSON.parse(userJsonClone);
console.log(parse);
console.log(user);
console.log(user === parse);
console.log(user.skills === parse.skills);