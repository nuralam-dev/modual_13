// Input: a number
// Output: product of its digits
// Returns: a number

// function productOfDigits(num) {
//   let str = num.toString();
//   let multi = 1;
//   for (let i = 0; i <= str.length - 1; i++) {
//     let num = str[i];
//     multi *= num;
//   }
//   return multi;
// }

// console.log(productOfDigits(72));

function productOfDigits(num){
  let str = num.toString();
  let multi= 1;
  for(let i=0; i<=str.length-1; i++){
   let num = str[i];
   multi *= num;
  //  console.log(num)
  }
    console.log(multi)

  return productOfDigits
}
productOfDigits(4040)