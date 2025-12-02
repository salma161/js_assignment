// (A) part 1

// Q1
// function convertString() {
//   let x = "123";

//   let num = Number(x);
//   num += 7;
//   console.log(num);
// }
// convertString()

// Q2
// function checkVariable(){
//  let x = 0;

//  if(x){
//   console.log("truthy");

//  }
//  else{
// console.log("invalid");

//  }
// }
// checkVariable()

// Q3
// function skipEven() {
//   for (let i = 0; i < 10; i++) {
//     if (i % 2 == 0) {
//       continue;
//     }
//     console.log(i);
//   }
// }
// skipEven();

// Q4
// function returnEven() {
//   let arr = [1, 2, 3, 4];
//   let evenNums = arr.filter(num => num % 2 == 0);
//   console.log(evenNums);
// }
// returnEven();

// Q5
// function mergeArrays() {
//   let arr1 = [1, 2, 3];
//   let arr2 = [4, 5, 6];
//   let mergedArr = [...arr1, ...arr2]
//   console.log(mergedArr);

// }
// mergeArrays()

// Q6
// function daySwitch() {
//   let day = 2;

//   switch (day) {
//     case 1:
//       console.log("sunday");
//       break;
//     case 2:
//       console.log("monday");
//       break;
//     case 3:
//       console.log("tuesday");
//       break;
//     case 4:
//       console.log("wednesday");
//       break;
//     case 5:
//       console.log("thursday");
//       break;
//     case 6:
//       console.log("friday");
//       break;
//     case 7:
//       console.log("saturday");
//       break;
//   }
// }
// daySwitch();

// Q7
// function getArrLenght() {
//   let arr = ["a", "ab", "abc"];

//   let arrLengths = arr.map(string => string.length);
//   console.log(arrLengths);

// }
// getArrLenght()

// Q8
// function division() {
//   let num = 15;

//   if (num % 3 == 0 && num % 5 == 0) {
//     console.log("divisible by both");
//   }
//   else {
//     console.log("not divisible by them");

//   }
// }
// division()

// Q9
// function squareNum() {
//   let num = 5;
//   let square = num => num ** 2;
//   console.log(square(num));

// }
// squareNum()

// Q10
// function stringDestructure() {
//   const person = { name: "john", age: 25 };
//   let { name, age } = person;
//   console.log(`${name} is ${age} years old`);
// }
// stringDestructure()

// Q11
// function sum(...numbers) {
//   let sum = 0;
//   for (const num of numbers) {
//     sum += num;
//   }
//   console.log(sum);
// }
// sum(1,2,3,4,5)

// Q12
// function success() {
//   return new Promise((r, j) => {
//     setTimeout(() => {
//       console.log("Success");
//       r();
//     }, 3000);
//   });
// }
// success()

// Q13
// function findLargestNum() {
//   const arr = [1, 3, 7, 2, 4];
//   arr.sort((a, b) => b - a);
//   console.log("the largest num is : ", arr[0]);
// }
// findLargestNum();

// Q14
// function returnKeys() {
//   let obj = { name: "john", age: 30 };
//   let keys = [];
//   for (const key in obj) {
//     keys.push(key);
//   }
//   console.log(keys);

// }
// returnKeys()

// Q15
// function stringSplit() {
//   let str = "the quick brown fox";
//   let newArr = str.split(" ");
//   console.log(newArr);
// }
// stringSplit();


// (b) part 2

// Q1
// ForEach: 
// عبارة عن array method
// بتاخد callback function
// بتلف بالـvalue
// بتمشي async مش بتستني الكود الي بياخد وقت
// For Of:
// بتلف بالـvalue
// بتستني الكود الي بياخد وقت

// Q2
// hoisting: رفع لكل الـdeclarations في أول الـscoop
// TDZ: هي المنطقة ما بين الـdeclaration والـinitialization في الـconst and let ومقدرش access حاجة منهم فيها
// function test(){

// console.log(x);



//   let x = 10;
// }
// test()

// Q3
// ==: بتقارن ما بين الـvalue بس 
// ===: بتقارن ما بين الـvalue والـtype

// Q4
// Try-catch: بستخدمها لو الكود ممكن يكون فيه مشكلة عشان تهندل الـerror من غير السيرفر ما يقف
// بتشتغل عن طريق اني بحط الكود في الـtry ولو كل حاجة تمام هيسكيب الـcatch ولو في مشكلة هيدخل في الـcatch والسيرفر مش هيقف
// مهم أستخدمها في الasync لأنها بتكون بتتعامل مع حاجات ممكن يحصل فيها errors زي الـfetch

// Q5
// type correction: الجافاسكريبت هي اللي بتعمله
// type conversion: أنا اللي بعمله بايدي
// correction: زي الـ + في الـconcatination لو في رقم بتحوله لـstring
// conversion: زي الـNumber object بحول بيه الـtype لـnumber

