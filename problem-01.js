// Input: a number
// Output: "Hot", "Cold", or "Normal"
// Returns: a string

function checkTemperature(temperature) {
  if (30 <= temperature) {
    return "Hot";
  } else if (15 >= temperature) {
    return "Cold";
  } else {
    return "Normal";
  }
}
console.log(checkTemperature(35)); // Output: "Hot"
console.log(checkTemperature(10)); // Output: "Cold"
console.log(checkTemperature(20)); // Output: "Normal"


function numberCheck(num){
    if(num >= 80){
        return "A+"
    }else if(num >= 70){
        return "A"
    }else{
        return "no grad"
    }
}
console.log(numberCheck(20));
console.log(numberCheck(90));
console.log(numberCheck(75));
console.log(numberCheck(50));
