// Input: a number
// Output: array of odd numbers from 1 to n
// Returns: an array

function getOddNumbers(odd) {
  let odds = [];
  for (let i = 1; i <= odd; i++) {
    if (i % 2 !== 0) {
      odds.push(i);
    }
  }
  return odds;
}

console.log(getOddNumbers(10));
