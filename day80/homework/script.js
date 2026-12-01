// 1)დაწერეთ პროგრამა, რომელიც მომხმარებელს შეეკითხება თავის ასაკს და დაადგენს არის თუ არა 18 წლის ან უფრო მეტის. თუ არის, გამოპრინტეთ "Adult", თუარადა - "Minor". გამოიყენე ternary operator
let age = prompt("შეიყვანეთ თქვენი ასაკი:")
let result = (age >= 18) ? "Adult" : "Minor"

console.log(result)

// 2) დაწერეთ ფუნქცია სახელად countBs, რომელიც იღებს სტრიქონს თავის ერთადერთ არგუმენტად და აბრუნებს სტრიქონში დიდი "B" სიმბოლოების რაოდენობას. გამოიყენე function expression
const countBs = function(str) {
  let count = 0;
  for (let i = 0; i < str.length; i+=1) {
    if (str[i] == 'B') {
      count+=1 
    }
  }
  return count;
}

console.log(countBs("A Big Blue Boat and a Ball"))

// 3) შექმენი ცვლადი number. თუ რიცხვი 10-დან 100-ის ჩათვლით არის, გამოიტანე "In Range", სხვა შემთხვევაში "Out of Range". გამოიყენე ternary
// ?

// 4)შექმენით Arrow Function, რომელსაც გადაეცემა ადამიანის ასაკი.
// თუ ასაკი 18 ან მეტია, დააბრუნოს "You can get a driving license", სხვა შემთხვევაში "You are too young".
const checkDrivingLicense = (age) => {
  return (age >= 18) ? "You can get a driving license" : "You are too young"
}

console.log(checkDrivingLicense(20))
console.log(checkDrivingLicense(16))
