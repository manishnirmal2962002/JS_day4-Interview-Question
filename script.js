//Q3.Give an example of inheritance using function constructor?
function Person(name) {
  this.name = name;
}
Person.prototype.sayHello = function () {
  console.log("Hello, " + this.name);
};
function Student(name) {
  Person.call(this, name); 
}
Student.prototype = Object.create(Person.prototype);
const s1 = new Student("Manish");
s1.sayHello();

//Q10.Give an example of async/await?
function getData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

async function fetchData() {
  const result = await getData();
  console.log(result);
}
fetchData();

//Q12.Code to explain map() and filter() in arrays?

const number = [1, 2, 3, 4];
const doubled = number.map(num => num * 2);
console.log(doubled); 

const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

//Q13.Given an array of 0's and 1's find out number of 0's.
let arr = [0,1,0,1,1,1,0,0,1,1];
let zero=[];
let one=[];
for(i=0; i<arr.length; i++)
{
  if(arr[i]===0){
  zero++;
  }
else{
(arr[i]===1)
   one++;
}
}
console.log(zero);
console.log(one);

//Q14.Given an array find out total no. of odd and even nos.

let odd =[];
let even =[];
arr = [7, 20, 9, 31, 54, 69];
for(i=0; i<arr.length; i++){
if ( arr[i] % 2 == 0 ){
  even.push(arr[i])
  }
  else{
    odd.push(arr[i])
  } 
  }
  console.log(even,odd);

//Q15.Given a string find out number of vowels.
let str = "Hello World";
let lowerCaseVowles = "aeiou";
let upperCaseVowles = "AEIOU";
let vowlesCount = 0;
let cosonantCount = 0;

for (let i = 0; i < str.length; i++) {
    if(lowerCaseVowles.includes(str[i]) || upperCaseVowles.includes(str[i])){
      vowlesCount++
  }
    else{
        cosonantCount++;
    }
  }
console.log(`Vowles count ${vowlesCount} & Consonant Count ${cosonantCount}`);

//Q16.Write a code to create two objects with 2 properties each, one will be string and other will be an array. Create a function to check if all the elements of the arrays in both the objects are same

const obj1 = {
  name: "Manish",
  skills: ["HTML", "CSS", "JavaScript"]
};
const obj2 = {
  name: "Rahul",
  skills: ["HTML", "CSS", "JavaScript"]
};
function areArraysSame(object1, object2) {
  const arr1 = object1.skills;
  const arr2 = object2.skills;

  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
   return true;
}
console.log(areArraysSame(obj1, obj2)); 


