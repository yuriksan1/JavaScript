// – Є масив:
//
//     [‘Main’,’Products’,’About us’,’Contacts’]
//
// Зробити ul в середині якої будуть лежати елементи масиву (кожен в своєму li)

let arr = ["Main","Products","About us","Contacts"];

let createUl = document.createElement("ul");

for (let item of arr) {
    let li = document.createElement("li");
    li.textContent = item;
    createUl.appendChild(li);
}
document.body.appendChild(createUl);