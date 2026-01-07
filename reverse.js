const string = "hello";
let reverseString = "";

for (let i = string.length - 1; i >= 0; i--) {
  const temp = string[i];
  reverseString = reverseString + temp;
}

console.log(reverseString);
