// შექმენი person ობიექტი:
// firstName
// lastName
// age
// city
// შექმენი წინადადება შემდეგი ფორმატით:

// "My name is Nika, I am 20 years old and I live in Tbilisi."

const person = {
  firstName: "Nika",
  lastName: "Beridze",
  age: 20,
  city: "Tbilisi",
  introduce: function() {
    return `My name is ${this.firstName}, I am ${this.age} years old and I live in ${this.city}.`;
  }
};

console.log(person.introduce());
