const string = "madam";

let reverse = string.split("").reverse().join("");

if (string == reverse) {
  console.log(true);
} else {
  console.log(false);
}
