document.title = "javascript";
//alert("avoid");
//1)document.write("<b>hello");
/*var i;
2)for loop:
for (i = 0; i <= 10; i++) {
  document.write("<b>The number is</b><br>" + i);
  document.write("</br>");
}*/
/*var b;
3)if/else statment:
b = 8;
if (b > 9) {
  document.write(true);
} else {
  document.write(false);
}*/
/*4)while loop:
var j = 0;
while (j <= 10) {
  console.log("the number is " + j);
  j++;
}
j = j + 1;

5)continue/break:
var a = 0;
for (a = 0; a <= 10; a++) {
  if (a == 3) {
    continue/break;
  }
  document.write("The number of a is = " + a);
  document.write("<br />");
}*/
/*6)operators in javascript:
arthemetic operator->
sum:
let a = 6;
let b = 3;
let x;
function add(a, b) {
  let x = a + b;
  return x;
}
console.log(add(a, b));
.product:
function prod() {
  x = a * b;
  return x;
}
result = prod(a, b);
console.log(result);*/
//asstematic operator->
/*var a=2;
var b=2;
console.log(a==b);
//logical operator->
//1)logical and:
console.log(true && true)
console.log(true && false)

//logical or:
console.log(true || false)
console.log(true || true);
console.log(false|| false)

//logicalnot:
console.log(!true)
console.log(!false)*/
//document css from javascript:
document.getElementsByTagName("body")[0].style.color = "red";
document.getElementsByTagName("body")[0].style.background = "black";

console.warn("its a warning");

/*types of data typ->
1.primitive data types:undefined,null,number,string,boolean,symbol
2.reference data types=arrays and objects

*/
//symbol->
/*let s1= Symbol("id");
let s2= Symbol("id");
console.log(s1==s2)*/
//arrays->
var arr = [1, 2, 3, 4];
console.log(arr);

function avg(a, b) {
  return (a + b) / 2;
}
c1 = avg(6, 7);
c2 = avg(1, 1);
console.log(c1, c2);

var arr = [1, 2, 3, 4, 5, 6];
/*console.log(arr);
for(var i=0;i<arr.length;i++){
  console.log("the values of array are: ",arr[i])
}*/

arr.forEach(function (element, index) {
  console.log("Value", index, "element is: ", element);
});
var j = 0;
do {
  console.log(arr[j]);
  j++;
  if (j == 2) {
    continue;
  }
} while (j < arr.length);

var myArr = ["ifra", 89, null, "books"];
console.log(myArr.length);
myArr.push("irfa");
//myArr.pop()
//myArr.shift();
const newlen = myArr.unshift("i love pakistan");
console.log(newlen);
console.log(myArr);
//DOM->
let myDate = new Date();
//console.log(myDate);
//document.write(myDate.getFullYear());
//document.write(myDate.getDay());
let elem = document.getElementsByClassName("h1");
//console.log(elem);
elem[0].classList.add("bg-back");
let el = document.getElementsByClassName("myDate");
console.log(el);
el[0].innerHTML = myDate;
el[0].classList.add("green");
let year = myDate.getFullYear();
let e = document.getElementsByClassName("year");
e[0].innerHTML = year;
e[0].classList.add("bg");

//let h = document.getElementById("click");
//h.style.border = "solid blue";
let day = myDate.getDay();
let days = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];
let l = document.getElementsByClassName("day");
l[0].innerHTML = days[day];
console.log(l);

let m = document.getElementById("click");
console.log(m.innerText);

t = document.getElementsByTagName("span");
createdElement = document.createElement("p");
createdElement.innerText = "time should be valued";
t[0].appendChild(createdElement);
console.log(createdElement);

createdElement2 = document.createElement("b");

createdElement2.innerText = "this is bold words";
t[0].replaceChild(createdElement2, createdElement);

let hand = document.querySelector("div");
console.log(hand);

let btn = document.getElementById("infoBtn");

btn.addEventListener("click", function () {
  // naya page open karo (blank)
  let newWindow = window.open("", "_blank");

  // uss new page ke andar HTML likh do
  newWindow.document.write(`
    <html>
      <head>
        <title>Information Page</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
            background-color: #be3737ff;
          }
          p {
            font-size: 18px;
            color: #333;
          }
        </style>
      </head>
      <body>
        <h2>Information</h2>
        <p>
          This is the information paragraph. You clicked the button, 
          and it opened in a new page.
          hello jeo !!!
        </p>
      </body>
    </html>
  `);
});
let li = document.getElementById("info");
li.addEventListener("click", function () {
  let newwindow = window.open("", "_blank");
  newwindow.document.write(` <html/>
  <head>
        <title>Information OF Javascript</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
            background-color: #710961ff;
          }
            h2{
             font-size: 38px;
            color: #2a181fff;
            }
          p {
            font-size: 18px;
            color: #924e6cff;
          }
            ul{
            font-size:18px;
            color :#924e6cff;
            }
            span{
              font-size:18px;
            color :#924e6cff;
            }
        </style>
      </head>
      <body>
        <h2>Javascript</h2>
        <p>
<b>What is JavaScript?
JavaScript is the programming language of the web.
<b>
It can calculate, manipulate and validate data.
<b>
It can update and change both HTML and CSS.

<p><strong>Why Study JavaScript?</strong></p>
        <p>JavaScript is one of the three core web languages:</p>
        <ul>
          <li>HTML – Defines the content of web pages</li>
          <li>CSS – Specifies the layout and design of web pages</li>
          <li>JavaScript – Programs the behavior of web pages</li>
        </ul>
<span>JavaScript Can Change HTML Content
One of many JavaScript HTML methods is getElementById().</span>
        </p>
      </body>
  
  </html>

 `);
});
