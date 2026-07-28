// Input: a number
// Output: the number with digits reversed
// Returns: a number

// function reverseNumber(num) {
//   let reverseNumber = "";
//   for (let i = num.length - 1; i >= 0; i--) {
//     let letter = num[i];
//     reverseNumber += letter;
//   }
//   return reverseNumber;
// }

// console.log(reverseNumber("26726"));

// function reverseNumber(num) {
//   let reversNumber = "";
//   for (let i = num.length - 1; i >= 0; i--) {
//     let number = num[i];
//     reversNumber += number;
//   }
//   return reversNumber;
// }
// console.log(reverseNumber("1233444"));

// let num = 5556677886433345;
// let str = num.toString();
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   reversed += str[i];
// }

// console.log(reversed);

// let num = 2983746;
// let str = num.toString();
// let reversed = "";
// for(let i=str.length-1; i>=0; i-- ){
// reversed+=(str[i]);
// }
// console.log(reversed)

function reverseNumber(num) {
  let str = num.toString();
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseNumber(378688));
