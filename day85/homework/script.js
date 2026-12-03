// 1. გამოიყენე while. დაბეჭდე რიცხვები 1-დან 10-ის ჩათვლით.
let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

// 2. დაბეჭდე ყველა ლუწი რიცხვი 2-დან 20-მდე. გამოიყენე while.
let i2 = 2;
while (i2 <= 20) {
  if (i2 % 2 === 0) {
    console.log(i2);
  }
  i2++;
}

// 3. შექმენი ცვლადი num = 10. დაბეჭდე რიცხვები 10-დან 1-მდე.
let num3 = 10;
while (num3 >= 1) {
  console.log(num3);
  num3--;
}

// 4. შექმენი ცვლადი sum = 0. იპოვე რიცხვების ჯამი 1-დან 50-მდე.
let sum4 = 0;
let i4 = 1;
while (i4 <= 50) {
  sum4 = sum4 + i4;
  i4++;
}
console.log(sum4);

// 5. დაბეჭდე 1-დან 100-მდე ყველა რიცხვი, რომელიც 5-ზე უნაშთოდ იყოფა.
let i5 = 1;
while (i5 <= 100) {
  if (i5 % 5 === 0) {
    console.log(i5);
  }
  i5++;
}

// 6. გამოიყენე do while. დაბეჭდე ყველა რიცხვი 1-დან 15-მდე.
let i6 = 1;
do {
  console.log(i6);
  i6++;
} while (i6 <= 15);

// 7. იპოვე 1-დან 20-მდე არსებული ყველა ლუწი რიცხვის ჯამი.
let sum7 = 0;
let i7 = 1;
while (i7 <= 20) {
  if (i7 % 2 === 0) {
    sum7 = sum7 + i7;
  }
  i7++;
}
console.log(sum7);

// 8. დაბეჭდე რიცხვები 20-დან 1-მდე.
let i8 = 20;
while (i8 >= 1) {
  console.log(i8);
  i8--;
}

// 9. შექმენი ცვლადი num = 3. ყოველ გამეორებაზე დაამატე 3. დაბეჭდე რიცხვები 3-დან 30-მდე.
let num9 = 3;
while (num9 <= 30) {
  console.log(num9);
  num9 = num9 + 3;
}

// 10. შექმენი ცვლადი num = 1. გამოიყენე do while. ციკლში შეამოწმე, იყოფა თუ არა რიცხვი 7-ზე. დაბეჭდე შესაბამისი შეტყობინება.
let num10 = 1;
do {
  if (num10 % 7 === 0) {
    console.log(num10 + " იყოფა 7-ზე");
  } else {
    console.log(num10 + " არ იყოფა 7-ზე");
  }
  num10++;
} while (num10 <= 20);

// 11. შექმენი მასივი: let numbers = [10, 20, 30, 40, 50]; while ციკლით გადაუარე მასივს. დაბეჭდე ყველა ელემენტი.
let numbers11 = [10, 20, 30, 40, 50];
let i11 = 0;
while (i11 < numbers11.length) {
  console.log(numbers11[i11]);
  i11++;
}

// 12. შექმენი მასივი: let numbers = [3, 8, 12, 5, 17, 20, 9]; გადაუარე მასივს while-ით. დაბეჭდე მხოლოდ ლუწი რიცხვები.
let numbers12 = [3, 8, 12, 5, 17, 20, 9];
let i12 = 0;
while (i12 < numbers12.length) {
  if (numbers12[i12] % 2 === 0) {
    console.log(numbers12[i12]);
  }
  i12++;
}

// 13. შექმენი მასივი: let numbers = [4, 15, 7, 22, 9, 30, 2]; დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.
let numbers13 = [4, 15, 7, 22, 9, 30, 2];
let i13 = 0;
while (i13 < numbers13.length) {
  if (numbers13[i13] > 10) {
    console.log(numbers13[i13]);
  }
  i13++;
}

// 14. შექმენი მასივი: let numbers = [-5, 10, -2, 7, 0, 15, -8]; დაითვალე რამდენი დადებითი რიცხვია მასივში. ბოლოს დაბეჭდე რაოდენობა.
let numbers14 = [-5, 10, -2, 7, 0, 15, -8];
let count14 = 0;
let i14 = 0;
while (i14 < numbers14.length) {
  if (numbers14[i14] > 0) {
    count14++;
  }
  i14++;
}
console.log(count14);

// 15. შექმენი მასივი: let numbers = [2, 8, 12, 5, 19, 30]; შეამოწმე, არის თუ არა მასივში რიცხვი 5. თუ იპოვი, დაბეჭდე "ვიპოვე!".
let numbers15 = [2, 8, 12, 5, 19, 30];
let i15 = 0;
while (i15 < numbers15.length) {
  if (numbers15[i15] === 5) {
    console.log("ვიპოვე!");
  }
  i15++;
}

// 16. შექმენი მასივი: let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"]; do while ციკლით დაბეჭდე ყველა ხილი.
let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"];
let i16 = 0;
do {
  console.log(fruits[i16]);
  i16++;
} while (i16 < fruits.length);

// 17. შექმენი მასივი: let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"]; შეამოწმე, არის თუ არა მასივში სახელი "ანა". თუ იპოვი, დაბეჭდე "სახელი არსებობს".
let names17 = ["ნიკა", "გიორგი", "ანა", "მარიამი"];
let i17 = 0;
while (i17 < names17.length) {
  if (names17[i17] === "ანა") {
    console.log("სახელი არსებობს");
  }
  i17++;
}

// 18. შექმენი მასივი: let numbers = [45, 120, 80, 250, 60, 300]; დაბეჭდე მხოლოდ 100-ზე დიდი რიცხვები.
let numbers18 = [45, 120, 80, 250, 60, 300];
let i18 = 0;
while (i18 < numbers18.length) {
  if (numbers18[i18] > 100) {
    console.log(numbers18[i18]);
  }
  i18++;
}

// 19. შექმენი მასივი: let numbers = [-3, 5, -8, 10, -2, 7]; დაითვალე რამდენი უარყოფითი რიცხვია მასივში.
let numbers19 = [-3, 5, -8, 10, -2, 7];
let count19 = 0;
let i19 = 0;
while (i19 < numbers19.length) {
  if (numbers19[i19] < 0) {
    count19++;
  }
  i19++;
}
console.log(count19);

// 20. შექმენი მასივი: let colors = ["red", "blue", "green", "yellow"]; შეამოწმე, არის თუ არა "green" მასივში. თუ არსებობს, დაბეჭდე "Green არსებობს მასივში". სხვა შემთხვევაში დაბეჭდე "Green ვერ მოიძებნა".
let colors20 = ["red", "blue", "green", "yellow"];
let found20 = false;
let i20 = 0;
while (i20 < colors20.length) {
  if (colors20[i20] === "green") {
    found20 = true;
  }
  i20++;
}
if (found20) {
  console.log("Green არსებობს მასივში");
} else {
  console.log("Green ვერ მოიძებნა");
}