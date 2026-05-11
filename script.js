









// let ism = prompt("Ismingizni kiriting:");
// let familiya = prompt("Familiyangizni kiriting:");

// let tanlov = prompt(
//   "So'zni bosh harf bilan yozish uchun 1 ni bosing," +
//   "kichik harf qilish uchun 2 ni bosing:"
// );

// if (tanlov == 1) {
//   alert(
//     ism.charAt(0).toUpperCase() + ism.slice(1) + " " +
//     familiya.charAt(0).toUpperCase() + familiya.slice(1)
//   );
// } else if (tanlov == 2) {
//   alert(
//     ism.toLowerCase() + " " + familiya.toLowerCase()
//   );
// } else {
//   alert("Noto'g'ri tanlov!");
// }




let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");

let tanlov = prompt(
  "So'zni bosh harf bilan yozish uchun 1 ni bosing," +
  "kichik harf qilish uchun 2 ni bosing:"
);

if (tanlov == 1) {
  alert(
    ism.charAt(0).toUpperCase() + ism.slice(1) + " " +
    familiya.charAt(0).toUpperCase() + familiya.slice(1)
  );
} else{
  alert(
    ism.toLowerCase() + " " + familiya.toLowerCase()
  );
}