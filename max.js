const array = [5, 1, 9, 3];
let maxNumber = 0;

for (let i = 0; i < array.length; i++) {
  if (array[i] > maxNumber) {
    maxNumber = array[i];
  }
}

console.log(maxNumber);
