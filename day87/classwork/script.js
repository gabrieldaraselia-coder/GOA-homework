let numbers = [12, 5, 87, 34, 21, 90, 43, 8, 56, 17];

// 1. ყველაზე დიდი რიცხვი
let maxNumber = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > maxNumber) {
    maxNumber = numbers[i];
  }
}
console.log("ყველაზე დიდი რიცხვი:", maxNumber)

// 2. ყველაზე პატარა რიცხვი
let minNumber = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] < minNumber) {
    minNumber = numbers[i];
  }
}
console.log("ყველაზე პატარა რიცხვი:", minNumber)

// 3. რამდენი რიცხვია 20-ზე მეტი
let greaterThan20 = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 20) {
    greaterThan20++;
  }
}
console.log("20-ზე მეტი რიცხვების რაოდენობა:", greaterThan20)

// 4. ყველა ლუწი რიცხვის ჯამი
let evenSum = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evenSum += numbers[i];
  }
}
console.log("ლუწი რიცხვების ჯამი:", evenSum)

// 5. იმ რიცხვების რაოდენობა, რომლებიც 10-სა და 50-ს შორისაა
let between10And50 = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 10 && numbers[i] < 50) {
    between10And50++;
  }
}
console.log("10-სა და 50-ს შორის მყოფი რიცხვების რაოდენობა:", between10And50)