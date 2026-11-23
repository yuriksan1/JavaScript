// – Створити функцію конструктор, яка дозволяє створювати об’єкти car, з властивостями модель, виробник,
// рік випуску, максимальна швидкість,об’єм двигуна. додати в об’єкт функції:
//
//     — drive () – яка виводить в консоль `їдемо зі швидкістю ${максимальна швидкість} на годину`
//
//     — info () – яка виводить всю інформацію про автомобіль в форматі `назва поля – значення поля`
//
//     — increaseMaxSpeed (newSpeed) – яка підвищує значення максимальної швидкості на значення newSpeed
//
//     — changeYear (newValue) – змінює рік випуску на значення newValue
//
//     — addDriver (driver) – приймає об’єкт який “водій” з довільним набором полів,
//     і додає його в поточний об’єкт car

function Car(model, manufacturer, year, maximumSpeed, engineCapacity) {
    this.model = model;
    this.manufacturer = manufacturer;
    this.year = year;
    this.maximumSpeed = maximumSpeed;
    this.engineCapacity = engineCapacity;

    this.drive = function () {
        console.log(`їдемо зі швидкістю ${this.maximumSpeed} на годину`);
    }

    this.info = function () {
        for (const key in this) {
            console.log(key, this[key]);
        }
    }

    this.increaseMaxSpeed = function (newSpeed) {
        console.log(this.maximumSpeed = this.maximumSpeed + newSpeed);
    }

    this.changeYear = function (newValue) {
        console.log(this.year = newValue);
    }

   this.addDriver = function (driver) {
        this.driver = driver;
   }

}


const car = new Car('BMW', 'Germany', 2000, 399, 4);
car.drive();
car.info();
car.increaseMaxSpeed(33);
car.changeYear(1888);
car.addDriver({name: 'Nikolo', age: 32});
console.log(car);
