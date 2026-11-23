// Створити форму з трьома полями для name, surname, age та кнопкою. При натисканні на кнопку зчитати
// дані з полів, та вивести об’єкт в документ. Іншими словами : заповнили форму, натиснули кнопку,
// під формою з’явився блок з вашим об’єктом.

let someForm = document.forms.formName;

let nameButton = someForm.nameButton;

let target = document.getElementById('target');

nameButton.addEventListener("click", function () {
    let nameValue = someForm.name.value;
    let surnameValue = someForm.surname.value;
    let ageValue = someForm.age.value;
    let obj = {nameValue, surnameValue, ageValue};
    console.log(obj);
    target.innerText = obj.nameValue + " " + obj.surnameValue + " " + obj.ageValue;
})

