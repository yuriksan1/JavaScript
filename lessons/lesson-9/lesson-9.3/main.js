let target = document.getElementById('target');
console.log(target.innerText);
// target.innerText = 'okten';
target.style.background = 'silver';
// // console.log(target.classList);
target.classList.add('foo');
target.classList.add('bar');
// // console.log(target.classList.item(0));
// // console.log(target.classList.contains('asd'));
// // target.classList.toggle('asd');

console.log(target.getAttribute("xxx"));
console.log(target.getAttribute("id"));
console.log(target.getAttribute("class"));
console.log(target.getAttribute("style"));

// target.setAttribute("id","qwertyui");
console.log(target.previousElementSibling);
console.log(target.nextElementSibling);
console.log(target.children);
console.log(target.childNodes);
target.innerHTML = `<b>Lorem ipsum dolor.</b>`;
console.log(target.outerHTML);

let xxx = document.getElementsByClassName("user");
console.log(xxx);