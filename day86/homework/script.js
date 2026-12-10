// 1) შექმენი product ობიექტი. დაამატე: name, price, quantity.
// გაზარდე რაოდენობა 10-ით. შეამცირე ფასი 20-ით. გამოიტანე საბოლოო მონაცემები.
const product = {
  name: "Laptop",
  price: 1500,
  quantity: 5
};
product.quantity += 10;
product.price -= 20;
console.log("product:", product);

// 2) შექმენი user ობიექტი. დაამატე: username, email, age, isOnline.
// შეცვალე isOnline მნიშვნელობა. დაამატე country property.
const user = {
  username: "nino_k",
  email: "nino@gmail.com",
  age: 24,
  isOnline: false
};
user.isOnline = true;
user.country = "Georgia";
console.log("user:", user);

// 3) შექმენი pet ობიექტი. დაამატე: name, type, age, color.
// შეცვალე ცხოველის ასაკი. წაშალე color property.
const pet = {
  name: "Rex",
  type: "Dog",
  age: 3,
  color: "Brown"
};
pet.age = 4;
delete pet.color;
console.log("pet:", pet);

// 4) შექმენი student ობიექტი შემდეგი თვისებებით: name, age, grade.
// შექმენი მეთოდი getInfo(), რომელიც this-ის გამოყენებით დააბრუნებს წინადადებას:
// "My name is Giorgi, I am 16 years old and I study in grade 10."
const student = {
  name: "Giorgi",
  age: 16,
  grade: 10,
  getInfo : function() {
    return `My name is ${this.name}, I am ${this.age} years old and I study in grade ${this.grade}.`;
  }
};
console.log("student:", student.getInfo());

// 5) შექმენი car ობიექტი: brand, model, year, color.
// შექმენი მეთოდი getCarInfo(), რომელიც გამოიტანს მანქანის სრულ ინფორმაციას this-ის გამოყენებით.
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2022,
  color: "Silver",
  getCarInfo : function() {
    return `${this.year} ${this.brand} ${this.model}, Color: ${this.color}`;
  }
};
console.log("car:", car.getCarInfo());

// 6) შექმენი phone ობიექტი: brand, model, price.
// შექმენი მეთოდი getPrice(), რომელიც დააბრუნებს ტელეფონის ფასს.
// შექმენი მეთოდი increasePrice(), რომელიც ტელეფონის ფასს 100-ით გაზრდის.
const phone = {
  brand: "Samsung",
  model: "Galaxy S24",
  price: 2200,
  getPrice : function() {
    return this.price;
  },
  increasePrice : function() {
    this.price += 100;
  }
};
phone.increasePrice();
console.log("phone price:", phone.getPrice());

// 7) შექმენი player ობიექტი: name, team, goals, assists.
// შექმენი მეთოდი getStats(), რომელიც გამოიტანს ფეხბურთელის სახელს, გუნდს, გოლებისა და ასისტების რაოდენობას.
const player = {
  name: "Khvicha",
  team: "Napoli",
  goals: 12,
  assists: 9,
  getStats : function() {
    return `Player: ${this.name} | Team: ${this.team} | Goals: ${this.goals} | Assists: ${this.assists}`;
  }
};
console.log("player:", player.getStats());

// 8) შექმენი bankAccount ობიექტი: owner, balance.
// შექმენი ორი მეთოდი:
// deposit(amount) – ანგარიშზე დაამატოს მიღებული თანხა.
// withdraw(amount) – ანგარიშს გამოაკლოს მიღებული თანხა.
// ორივე მეთოდში გამოიყენე this.balance.
const bankAccount = {
  owner: "Luka",
  balance: 1000,
  deposit : function(amount) {
    if (amount > 0) {
      this.balance += amount;
    }
  },
  withdraw : function(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
    } 
    else {
      console.log("არასაკმარისი თანხა ან არასწორი რაოდენობა");
    }
  }
};
bankAccount.deposit(250);
bankAccount.withdraw(400);
console.log("bankAccount balance:", bankAccount.balance);

// 9) შექმენი book ობიექტი: title, author, pages, currentPage.
// შექმენი მეთოდი readPages(number), რომელიც currentPage-ს გაზრდის მიღებული რიცხვით.
// შექმენი მეთოდი getProgress(), რომელიც გამოიტანს წაკითხული გვერდების რაოდენობას.
// ?

// 10) შექმენი product ობიექტი: name, price, quantity.
// შექმენი მეთოდი sell(amount), რომელიც გაყიდული პროდუქციის რაოდენობას გამოაკლებს მარაგს.
// შექმენი მეთოდი getTotalPrice(), რომელიც დააბრუნებს დარჩენილი პროდუქციის საერთო ღირებულებას.
const storeProduct = {
  name: "Headphones",
  price: 150,
  quantity: 20,
  sell : function(amount) {
    if (amount > 0 && amount <= this.quantity) {
      this.quantity -= amount;
    } 
    else {
      console.log("მარაგში საკმარისი რაოდენობა არ არის");
    }
  },
  getTotalPrice : function() {
    return this.price * this.quantity;
  }
};
storeProduct.sell(5);
console.log("storeProduct total price:", storeProduct.getTotalPrice());