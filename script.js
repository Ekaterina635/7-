// 1
const str="JavaScript is fun!"
console.log(str.includes("fun"));

// 2
let x=0
if (!x) { 
    console.log("Значение неверно")
}  else {
    console.log("Верно")
}  

// 3
let firstName = "John";
let lastName = "Doe";
let occupation="software developer"
const greeting = `Hello, my name is ${firstName} ${lastName}. I am a ${occupation}.`;

console.log(greeting)

// 4
console.log(null===undefined)
// у nul и undefined разные примитивы, поэтому в сравнении с учётом типа примитива, показывается значение false.
console.log(null==undefined)
// так как null и undefined оба являются falsy значениями, консоль выводит true

// 5
console.log(1+'1')
/* 
в консоль вывелось 11, так как первая единица является number, а вторая string.
Поэтому программа воспринимает это как то, что их просто надо написать вместе слитно, как слова.
*/