const array = [1, 2, 2, 3, 4, 4, 5, 1, 2, 3, 8, 7, 4, 4, 49, 9, 8, 7];

for (let i = 0; i < array.length; i++) {
  for (let j = i + 1; j < array.length; j++) {
    if (array[i] == array[j]) {
      array.splice(j, 1);
      j--;
    }
  }
}

console.log(array.length);
