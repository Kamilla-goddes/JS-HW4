let text1 = "hello";
let text2 = "hi";
if (text1 !== "" && text2 !== "") {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}

let number1 = 6;
let number2 = 5;
let sum = number1 + number2;
if (sum > 10) {
  console.log("Сума більша за 10");
} else {
  console.log("Сума менша або дорівнює 10");
}

let text = "I love JavaScript";
if (text.includes("JavaScript")) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}

let number = 15;
if (number > 10 && number < 20) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}

let name = "kamila";
let email = "kamillakamisya@gmail.com";
let password = "123456";

if (
  name.length >= 3 &&
  email.includes("@") &&
  email.indexOf(".") > email.indexOf("@") &&
  password.length >= 6
) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}
