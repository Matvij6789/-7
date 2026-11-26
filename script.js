let arr = [5, 15, 25];
arr[1] = 10;
console.log(arr);

let fruits = ["Яблуко", "Банан", "Апельсин"];
fruits.push("Груша");
console.log(fruits);

let nums = [2, 4, 6, 8, 10];
let sum = 0;

for (let i = 0; i < nums.length; i++) {
  sum = sum + nums[i];
}

console.log(sum);

let arr2 = [1, 2, 3, 4, 5];

for (let i = 0; i < arr2.length; i++) {
  console.log(arr2[i]);
}

let words = ["Привіт", "Кіт", "Машина", "Дім", "Комп'ютер"];

for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

let numbers = [12, 45, 7, 89, 23, 56, 34, 91, 5, 67];
let max = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log(max);

let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < arr3.length; i++) {
  if (arr3[i] % 2 == 0) {
    console.log(arr3[i]);
  }
}
