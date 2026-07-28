// Input: a string (lowercase letters only)
// Output: count of vowels
// Returns: a number

function countVowels(str) {
  let vowel = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    let letter = str[i];
    if (vowel.includes(letter)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("javascript"));
