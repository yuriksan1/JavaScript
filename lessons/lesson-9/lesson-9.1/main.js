// console.log(document);
// console.log(document.head);
// console.log(document.head.innerHTML);
// console.log(document.head.children);
// console.log(document.body);
// console.log(document.body.innerHTML);
//
// let ul1 = document.getElementById('list-1');
// console.log(ul1);
//
// let menuCollection = document.getElementsByClassName('menu');
// console.log(menuCollection);
//
// for (const item of menuCollection) {
//     console.log(item);
// }
//
// console.log('-------------------------');

// let liList = document.getElementsByTagName("li");
// console.log(liList);

// let list1 = document.getElementById('list-1');
// console.log(list1);
//
// let list1LiCollection = list1.getElementsByTagName('li');
// console.log(list1LiCollection);

// console.log(document.querySelector('body .menu'));
// console.log(document.querySelectorAll('body .menu'));

let nodeListOf = document.querySelectorAll('#list-2>li');
console.log(nodeListOf);

for (let node of nodeListOf) {
    console.log(node);
}















