// – створити клас/функцію конструктор попелюшка з полями ім’я, вік, розмір ноги.
// Створити масив з 10 попелюшок.
//
//     Створити об’єкт класу “принц” за допомоги класу який має поля ім’я, вік, туфелька яку він знайшов.
//
//     За допомоги циклу знайти, яка попелюшка повинна бути з принцом.
//


function Cinderella(name, age, footSize){
    this.name = name;
    this.age = age;
    this.footSize = footSize;

}

class Prince{
    constructor(name,age,theShoeHeFound) {
        this.name = name;
        this.age = age;
        this.theShoeHeFound = theShoeHeFound;
    }
}

let peoples = [
    new Cinderella('Olya',22,36),
    new Cinderella('Ira', 33,46),
    new Cinderella('Vika', 18,33),
    new Cinderella('Samuda', 23,45),
    new Cinderella('Tambah', 55,22),
    new Cinderella('Tana', 51,42),
    new Cinderella('Veronika',20,18),
    new Cinderella('Virgina', 53,42),
    new Cinderella('Olga', 24,20),
    new Cinderella('Tito', 33,22),
];

let prince = new Prince('Yura',26,20 );

for (let item of peoples){
    if(prince.theShoeHeFound === item.footSize){
        console.log(`Принц знайшов принцесу ${item.name}`);
    }
}
// ! Додатково, знайти необхідну попелюшку за допомогою функції масиву find та відповідного колбеку
// let princes = peoples.find(x => x.footSize === prince.theShoeHeFound);
// console.log(princes);



console.log(prince);
console.log(peoples);
