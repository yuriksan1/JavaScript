// – Взяти масив з  User[] з попереднього завдання, та відсортувати його по id. по зростанню (sort)
function User(id, name, surname, email, phone) {
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.phone = phone;
}

const users = [
    new User(1, 'Yura', 'Komov', 'yura@gmail.com', '12345678'),
    new User(92, 'Oleg', 'Stec', 'oleg@gmail.com', '241312312'),
    new User(3, 'Vasya', 'Gor', 'vasya@gmail.com', '3456788'),
    new User(84, 'Ivan', 'Stec', 'ivan@gmail.com', '4566788'),
    new User(5, 'Igor', 'Col', 'igor@gmail.com', '5678909876'),
    new User(76, 'Glib', 'Goal', 'glib@gmail.com', '6543213456'),
    new User(7, 'Olya', 'Bezk', 'olya@gmail.com', '123465433'),
    new User(68, 'Helga', 'Helsi', 'helga@gmail.com', '1235464'),
    new User(9, 'Marian', 'Yidf', 'marian@gmail.com', '12345644'),
    new User(510, 'Taxo', 'Bimd', 'taxo@gmail.com', '3452413323')
];

let sortUsers = users.sort((user1, user2) => user1.id - user2.id);
console.log(sortUsers);
