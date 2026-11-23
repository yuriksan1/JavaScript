// – Взяти масив (Client [] з попереднього завдання). Відсортувати його за
// кількістю товарів в полі order по зростанню. (sort)
function Client(id, name, surname , email, phone, order){
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.phone = phone;
    this.order = order;
}

let clients = [
    new Client(1,'Yura','Komov','yura@gmail.com','1234567',[{title:'tv',price:22222},{title:'radio',price:333333},{title:'smartphone',price:999999}]),
    new Client(2,'Oleg','QQQ','oleg@gmail.com','3241423241',[{title:'мультипіч',price:33333},{title:'notebook',price:44444}]),
    new Client(3,'Ivan','WWW','ivan@gmail.com','2141241242',[{title:'скутер',price:44444},{title:'кавоварка',price:55555},{title:'стіл',price:7777},{title:'мишка',price:22}]),
    new Client(4,'Olya','EEE','olya@gmail.com','32132412',[{title:'кавоварка',price:55555}]),
    new Client(5,'Vasya','TTT','vasya@gmail.com','23432424',[{title:'пилосос',price:777777},{title:'холодильник',price:888888},{title:'пральна машина',price:666666}])
];

let clientsSorted = clients.sort((client1, client2) => client1.order.length - client2.order.length);
console.log(clientsSorted);

