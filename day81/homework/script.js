// 1) ტექსტის შეცვლა
// შექმენი HTML-ში ერთი პარაგრაფი და ერთი ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფის ტექსტი შეიცვალოს.
// ახალი ტექსტი იყოს: "Hello, JavaScript!"
const body = document.body
const Button = document.getElementById("btn")

Button.addEventListener("click", () => {
    let par = document.createElement("p")
    par.innerHTML("Hello, JavaScript!")
    body.appendChild(par)
})

// 2) შექმენი პარაგრაფი და ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფი დაიმალოს.
// გამოიყენე style.display.
const text2 = document.getElementById('text2')
const btn2 = document.getElementById('btn2')
btn2.addEventListener('click', () => {
    text2.style.display = 'none'
})


// 3) შექმენი პარაგრაფი და ღილაკი.
// პირველ დაჭერაზე პარაგრაფი დაიმალოს.
// მეორე დაჭერაზე ისევ გამოჩნდეს.
// გამოიყენე if/else.
const text3 = document.getElementById('text3')
const btn3 = document.getElementById('btn3')
btn3.addEventListener('click', () => {
    if(text3.style.display === 'none'){
    text3.style.display = 'block'
} 
    else{
    text3.style.display = 'none'
}
})


// 4)  შექმენი ერთი div ელემენტი და ღილაკი.
// ღილაკზე დაჭერისას div-ის ფონი გახდეს ლურჯი.
// მეორე დაჭერაზე გახდეს ყვითელი.
const box4 = document.getElementById('box4')
const btn4 = document.getElementById('btn4')

btn4.addEventListener('click', () => {
    if (box4.style.backgroundColor === 'blue') {
      box4.style.backgroundColor = 'yellow'
    } else {
      box4.style.backgroundColor = 'blue'
    }
})



// 5) შექმენი Like ღილაკი და პარაგრაფი, სადაც გამოჩნდება მოწონებების რაოდენობა.
// ყოველ დაჭერაზე Like-ების რაოდენობა გაიზარდოს ერთით.
// რაოდენობა დაიწყოს 0-დან.

const likeBtn = document.getElementById('likeBtn')
const likeCount = document.getElementById('likeCount')
let likes = 0

likeBtn.addEventListener('click', () => {
    likes++;
    likeCount.textContent = likes
})


// 6) შექმენი ვებგვერდი სათაურით, პარაგრაფით და ღილაკით.
// ღილაკზე დაჭერისას გვერდის ფონი გახდეს შავი.
// ტექსტის ფერი გახდეს თეთრი.
// მეორე დაჭერაზე ყველაფერი დაუბრუნდეს საწყის მდგომარეობას.
// ?


// 7) შექმენი სურათი და ღილაკი.
// ღილაკზე დაჭერისას სურათი შეიცვალოს სხვა სურათით.
// გამოიყენე src ატრიბუტი.
const myImg = document.getElementById('myImg')
const imgBtn = document.getElementById('imgBtn')

imgBtn.addEventListener('click', () => {
  myImg.src = " "
})


// 8) შექმენი სამი ღილაკი:
// Increase
// Decrease
// Reset
// შექმენი პარაგრაფი, რომელშიც გამოჩნდება რიცხვი.
// Increase ზრდის რიცხვს ერთით.
// Decrease ამცირებს რიცხვს ერთით.
// Reset აბრუნებს რიცხვს 0-ზე.
const counter = document.getElementById('counter')
let count = 0

const MyBtn = document.getElementById('incBtn')
MyBtn.addEventListener('click', () => {
  count++
  counter.textContent = count
})

const MyBtn1 = document.getElementById('incBtn')
MyBtn1.addEventListener('click', () => {
  count--
  counter.textContent = count
})

const MyBtn2 = document.getElementById('incBtn')
MyBtn2.addEventListener('click', () => {
  count = 0
  counter.textContent = count
})


// 9) შექმენი პარაგრაფი და ორი ღილაკი:
// Increase Font
// Decrease Font
// პირველი ღილაკი ზრდის ტექსტის ზომას 2px-ით, მეორე ამცირებს 2px-ით.
// ?


// 10) შექმენი სამი კითხვა და თითოეულ კითხვას დაუმატე პასუხი.
// პასუხები თავდაპირველად დამალული უნდა იყოს.
// კითხვაზე დაჭერისას შესაბამისი პასუხი გამოჩნდეს.
// ხელახლა დაჭერისას დაიმალოს.
// ?