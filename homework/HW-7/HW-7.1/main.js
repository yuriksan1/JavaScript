// – Створити функцію конструктор для об’єктів User з полями id, name, surname , email, phone
// створити пустий масив, наповнити його 10 об’єктами new User(….)
function User(id, name, surname, email, phone) {
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.phone = phone;
}

let user = new User(111, 'Oleg', 'Vitkoff', 'yurakomow@gmail.com', '380981729814');
console.log(user);

let users = [
    new User(1, 'Yura', 'Komov', 'yura@gmail.com', '12345678'),
    new User(2, 'Oleg', 'Stec', 'oleg@gmail.com', '241312312'),
    new User(3, 'Vasya', 'Gor', 'vasya@gmail.com', '3456788'),
    new User(4, 'Ivan', 'Stec', 'ivan@gmail.com', '4566788'),
    new User(5, 'Igor', 'Col', 'igor@gmail.com', '5678909876'),
    new User(6, 'Glib', 'Goal', 'glib@gmail.com', '6543213456'),
    new User(7, 'Olya', 'Bezk', 'olya@gmail.com', '123465433'),
    new User(8, 'Helga', 'Helsi', 'helga@gmail.com', '1235464'),
    new User(9, 'Marian', 'Yidf', 'marian@gmail.com', '12345644'),
    new User(10, 'Taxo', 'Bimd', 'taxo@gmail.com', '3452413323')
];
console.log(users);