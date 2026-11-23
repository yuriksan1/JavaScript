class Car {
    constructor(model, manufacturer, year, maximumSpeed, engineCapacity) {
        this.model = model;
        this.manufacturer = manufacturer;
        this.year = year;
        this.maximumSpeed = maximumSpeed;
        this.engineCapacity = engineCapacity;
    }
    drive (){
        console.log(`їдемо зі швидкістю ${this.maximumSpeed} на годину`);
    }

    info (){
        for (const key in this) {
            console.log(key, this[key])
        }
    }

    increaseMaxSpeed (newSpeed){
        console.log(this.maximumSpeed = this.maximumSpeed + newSpeed);
    }

    changeYear (newValue){
        console.log(this.year = newValue);
    }

    addDriver (driver){
        console.log(this.driver = driver);
    }
}





let car = new Car('Audi','Germany',1999,200,4);
car.drive();
car.info();
car.increaseMaxSpeed(77);
car.changeYear(2011);
car.addDriver({name:'Ivan',age:22});
console.log(car);
