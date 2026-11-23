// – створити інпут, який приймає вік людини, та кнопку, яка підтверджує дію. При натисканні
// на кнопку зчитати інформацію з інпуту та перевірити вік, чи менше він за 18, та повідомити про це
// користувача

let btn = document.getElementsByTagName("button")[0];

btn.onclick = function () {
    let input = document.getElementById("age");
    if (input.value <= 18) {
        console.log("Вік менший або дорівнює 18");
    }else {
        console.log("Вік більший за 18");
    }
}

