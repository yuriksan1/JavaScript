let set = new Set();
set.add('JavaScript');
set.add('Java');
set.add('JavaScript');
set.add('React');
console.log(set);
console.log(set.has('Java'));
set.delete('Java');
console.log(set);
console.log(set.size);
set.forEach(value => console.log(value));

let arrFromSet = Array.from(set);
console.log(arrFromSet);

let set2 = new Set([11,22,33,44,11,22,55]);
console.log(set2);
let arrNumbers = Array.from(set2);
console.log(arrNumbers);