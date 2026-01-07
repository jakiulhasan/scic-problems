const string = "hello world";

const array = string
  .split(" ")
  .map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  })
  .join(" ");

console.log(array);
