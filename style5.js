//Task 1 — Spread Operator
//Create 2 arrays:
//let frontEnd = ["HTML","CSS"]
//let backEnd = ["Node","MongoDB"]
//Using spread operator:
//•	Merge both arrays
//•	Print the merged array
let frontEnd = ["HTML","CSS"];
let backEnd = ["Node","MongoDB"];
let mergearr = [...frontend , ...backend];

console.log(mergearr);

______________________________________

//Task 2 — Copy Array
//Create:
//let original = [1,2,3]
//Using spread operator:
//•	Copy array into another variable
//•	Add 4 into copied array
//•	Print both arrays
//•	Check original array changed or not

let original = [1,2,3];
let copyarr = [...original];
copyarr.push(4);
console.log(original);
console.log(copyarr);
//The output will show that the original array is [1, 2, 3] which has not changed, and the copied array is [1, 2, 3, 4] which has the new value added. This confirms that the original array has not changed after copying and modifying the copied array.
________________________________________

//Task 3 — Object Merge
//Create 2 objects:
//let student1 = {
 // name : "Rahul"
//}

//let student2 = {
 // role : "Developer"
//}
//Using spread operator:
//•	Merge objects
//•	Print result
let student1 = {
  name : "Rahul"
}

let student2 = {
  role : "Developer"
}

let mergestudent = [...student1 , ...student2];

console.log(mergestudent);
______________________________________________________________________

//Create function:
//function total(a,b,...rest)
//Tasks:
//•	Print a
//•	Print b
//•	Print remaining values
//•	Print total count of remaining values
//Call function with 8 values.

function total(a,b,...rest){
    console.log(a);
    console.log(b);
    console.log(rest);
    console.log(rest.length);
}

total(10,20,30,40,50,60,70,80,90,100);
________________________________________________________________________
//Destructuring Tasks
//Task 5 — Array Destructuring
//Create:
//let colors = ["red","green","blue","yellow"]
//Tasks:
//•	Store all values into separate variables using destructuring
//•	Print only blue color

let colors = ["red","green","blue","yellow"]


let(b1,b2,b3,b4) = colors;

console.log(b3);

_________________________________________________________________

//Task 6 — Nested Array Destructuring
//Create:
//let data = [1,[2,[3,[4]]]]
//Tasks:
//•	Access all values using destructuring only
//•	Print:
//1 2 3 4

let data = [1,[2,[3,[4]]]]

let a1 = data[0];
let a2 = data[1][0];
let a3 = data[1][1][0];
let a4 = data[1][1][1][0];
console.log(a1);
console.log(a2);
console.log(a3);
console.log(a4);    


___________________________________________________________________

//Task 7 — Object Destructuring
//Create:
//let mobile = {
 // brand : "Samsung",
  //price : 20000,
  //color : "black"
//}
//Tasks:
//•	Destructure all properties
//•	Print:
//Samsung black

let mobile = {
    brand : "samsung",
    price : 20000,
    color : "black"         
}
let {brand,price,color} = mobile;
console.log(brand,color);

________________________________________________________________________________

//Array Manipulation Tasks
//Task 8 — push() & pop()
//Create:
//let numbers = [1,2,3]
//Tasks:
//•	Add 4,5,6 using push
//•	Remove last value using pop
//•	Print final array

let numbers = [1,2,3];
numbers.push(4,5,6);
numbers.pop();
console.log(numbers);   

_________________________________________________________________


//Task 9 — shift() & unshift()
//Create:
//let fruits = ["banana","orange"]
//Tasks:
//•	Add "apple" in first position
//•	Remove first value
//•	Print final result

let fruits = ["banana","orange"];
fruits.unshift("apple");
fruits.shift();
console.log(fruits);
___________________________________________________________________

//Task 10 — splice()
//Create:
//let arr = [1,2,30,40,5,6]
//Tasks:
//•	Remove 30 and 40
//•	Add 3 and 4
//•	Print final array
//Expected Output:
//[1,2,3,4,5,6]


let arr = [1,2,30,40,5,6];
arr.splice(2,2,3,4);
console.log(arr);
____________________________________

//Task 11 — concat()
//Create 2 arrays:
//let a = [1,2]
//let b = [3,4]
//Tasks:
//•	Merge using concat
//•	Add extra values 5,6
//•	Print result
let a = [1,2];
let b = [3,4];
let c = a.concat(b,5,6);
console.log(c);
______________________________________

//Task 12 — slice()
//Create:
//let marks = [10,20,30,40,50,60]
//Tasks:
//•	Extract only 30,40,50
//•	Print extracted array
let marks = [10,20,30,40,50,60]
    let extracted = marks.slice(2, 5);
console.log(extracted);
//10 is 0 20 is 1 , 30 is 2, 40 is 3, 50 is 4 and 60 is 5. So to extract 30,40,50 we need to start from index 2 and end at index 5 (exclusive) which gives us the extracted array [30, 40, 50].
________________________________________
//Task 13 — flat()
//Create:
//let nest = [1,[2,[3,[4,[5]]]]]
//Tasks:
//•	Convert nested array into single array
//•	Print result
let nest = [1,[2,[3,[4,[5]]]]]
let flatArray = nest.flat(5);
console.log(flatArray);
________________________________________________

//Task 14 — fill()
//Create:
//let arr = [1,2,3,4,5]
//Tasks:
//•	Replace last 2 values with "done"
//•	Print array

let arr = [1,2,3,4,5];
arr.fill("done", 3, 5);
console.log(arr);
_________________________________________________


//Task 15 — includes()
//Create:
//let values = [10,20,30,40]
//Tasks:
//•	Check 20 exists or not
//•	Check 100 exists or not

let values = [10,20,30,40];
console.log(values.includes(20));
console.log(values.includes(100));  
//20 exists but 100 does not exist in the array

______________________________________

//Task 16 — indexOf()
//Create:
//let arr = [1,2,3,4,3,2]
//Tasks:
//•	Find first index of 3
//•	Find first index of 2

let arr = [1,2,3,4,3,2];
console.log(arr.indexOf(3));
console.log(arr.indexOf(2));
//The first index of 3 is 2 and the first index of 2 is 1

________________________________________
//Task 17 — lastIndexOf()
//Using same array:
//let arr = [1,2,3,4,3,2]
//Tasks:
//•	Find last index of 3
//•	Find last index of 2

let arr = [1,2,3,4,3,2];
console.log(arr.lastIndexOf(3));
console.log(arr.lastIndexOf(2));
//The last index of 3 is 4 and the last index of 2 is 5
______________________________________
//Task 18 — sort()
//Create:
//let nums = [100,2,55,1,9]
//Tasks:
//•	Sort array
//•	Observe wrong output
//  •	Then solve using compare function
let nums = [100,2,55,1,9];
nums.sort();
console.log(nums);
//The output is [1, 100, 2, 55, 9] which is wrong because it sorts the numbers as strings. To solve this we can use a compare function.     
nums.sort(function(a, b) {
  return a - b;
});
console.log(nums);
//The output is [1, 2, 9, 55, 100] which is correct because it sorts the numbers in ascending order using the compare function.         
_______________________________________
//Task 19 — reverse()
//Create:
//let letters = ["a","b","c","d"]
//Tasks:
//•	Reverse array
//•	Print output

let letters = ["a","b","c","d"];
letters.reverse();
console.log(letters);
//The output is ["d", "c", "b", "a"] which is the reversed array.       


______________________________________________________________________________________________________________

//Real-Time Logical Tasks
//Task 20 — Student Management
//Create student array:
//let students = ["Rahul","Ajay","Kumar"]
//Tasks:
//•	Add new student
//•	Remove one student
//•	Replace one student name
//•	Reverse student list
let students = ["rahul","ajay","kumar"];
students.push("vijay");
students.splice(students.indexOf("ajay"), 1, "suresh");
students.reverse();
console.log(students);
//The output is ["vijay", "suresh", "kumar", "rahul"] which is the modified student list after adding a new student, replacing one student name, and reversing the list.
________________________________________

//Task 21 — Shopping Cart
//Create:
//let cart = ["Shoes","Watch","Phone"]
//Tasks:
//•	Add "Laptop"
//•	Remove "Watch"
//•	Check "Phone" exists or not
//•	Print total cart items

let cart = ["shoes","watch","phone"];
cart.push("laptop");
cart.splice(cart.indexOf("watch"), 1);
console.log(cart.includes("phone"));
console.log(cart.length);
//The output is true which means "Phone" exists in the cart and the total cart items are 3 after adding "Laptop" and removing "Watch".  
______________________________________

//Task 22 — Employee Database
// Create object:
let employee = {
  name : "Naveen",
  role : "Web Developer",
  salary : "5LPA"
}
//Tasks:
//•	Destructure all values
//•	Copy object using spread operator
//•	Change salary in copied object only
//•	Check original object changed or not

let {name, role, salary} = employee;
let copiedEmployee = {...employee};
copiedEmployee.salary = "6LPA";
console.log(employee.salary);
//The output is "5LPA" which means the original object has not changed after copying and modifying the salary in the copied object.
________________________________________
//Advanced Logical Tasks
//Task 23 — Custom Function
//Create function:
//function company(name,...skills)
//Tasks:
//•	Print employee name
//•	Print all skills
//•	Print total skill count
//Example Call:
//company("Naveen","HTML","CSS","JS","React")

function company(name,...skills){
    console.log(name);
    console.log(skills);
    console.log(skills.length);
}

company("Naveen","HTML","CSS","JS","React");
//The output is "Naveen" which is the employee name, ["HTML", "CSS", "JS", "React"] which are the skills, and 4 which is the total skill count. 

________________________________________

//Task 24 — Array Analyzer
//Create array:
//let data = [1,2,3,4,5,6,7,8,9,10]
//Tasks:
//•	Extract first 5 values
//•	Reverse array
//•	Check number 7 exists or not
//•	Find index of 10
let data = [1,2,3,4,5,6,7,8,9,10];
let firstFive = data.slice(0, 5);
console.log(firstFive);
data.reverse();
console.log(data);
console.log(data.includes(7));
console.log(data.indexOf(10));

________________________________________
//Task 25 — Complete Challenge
//Create:
//let users = [
    //{name:"Rahul",role:"Developer"},
  //{name:"Ajay",role:"Designer"},
  //{name:"Kumar",role:"Tester"}
//]
//Tasks:
//•	Add new user
//•	Remove last user
//•	Merge another array of users
//•	Print all user names only
//•	Reverse final array

let users = [
  {name:"Rahul",role:"Developer"},
  {name:"Ajay",role:"Designer"},
  {name:"Kumar",role:"Tester"}
]
users.push({name:"vijay",role:"manager"});
console.log(users);
users.pop();
console.log(users);
let newUsers = [
    { name: "Arun", role: "HR" },
    { name: "Meena", role: "Support" }
];

// Merge arrays
users = users.concat(newUsers);

console.log("After Merging Arrays:", users);

// Print all user names only
console.log("User Names:");

for (let user of users) {
    console.log(user.name);
}

// Reverse final array
users.reverse();
console.log("Reversed User Array:", users);
//The output will show the modified users array after adding a new user, removing the last user, merging another array of users, printing all user names, and reversing the final array.    