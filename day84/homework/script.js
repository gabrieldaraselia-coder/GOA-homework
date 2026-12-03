// შექმენი input და p ელემენტი, მომხმარებელმა შეიყვანოს სახელი და change ივენთის გამოყენებით პარაგრაფში გამოიტანე შეყვანილი სახელი.

const nameInput = document.getElementById("nameInput")
const nameOutput = document.getElementById("nameOutput")

nameInput.addEventListener("change", function() {
    nameOutput.textContent = nameInput.value
})

// შექმენი რიცხვის შესაყვანი input და ასაკის შეცვლისას პარაგრაფში გამოიტანე: შენი ასაკია: 15 (მაგალითად).

const ageInput = document.getElementById("ageInput")
const ageOutput = document.getElementById("ageOutput")

ageInput.addEventListener("change", function() {
    ageOutput.textContent = "Your age is: " + ageInput.value
})

// შექმენი input type="range" მინიმალური 10 და მაქსიმალური 50 მნიშვნელობით და change ივენთით შეცვალე პარაგრაფის fontSize.

const sizeRange = document.getElementById("sizeRange")
const sizeText = document.getElementById("sizeText")

sizeRange.addEventListener("change", function() {
    sizeText.style.fontSize = sizeRange.value + "px"
})

// შექმენი სამი Checkbox (ფეხბურთი, პროგრამირება, კითხვა) და მონიშვნის ან მოხსნისას პარაგრაფში გამოიტანე შესაბამისი ჰობი.
// ?


// შექმენი input type="password" და Checkbox; მონიშვნისას ველი გახდეს text, მოხსნისას ისევ password.

const passwordInput = document.getElementById("passwordInput");
const showPasswordCheckbox = document.getElementById("showPasswordCheckbox");

showPasswordCheckbox.addEventListener("change", function() {
    if (showPasswordCheckbox.checked) {
        passwordInput.type = "text"
    } else {
        passwordInput.type = "password"
    }
})


// შექმენი select 4 ფერით და პარაგრაფი; არჩეული ფერის მიხედვით შეცვალე პარაგრაფის ტექსტის ფერი.
// ?

// შექმენი Checkbox და პარაგრაფი; Checkbox-ის მონიშვნისას პარაგრაფი დაიმალოს, მოხსნისას ისევ გამოჩნდეს.
const hidep = document.getElementById("p1")
const hideparagraph = document.getElementById("hideparagraph")

hideparagraph.addEventListener("change", function() {
    if (hideparagraph.checked) {
        hidep.style.display = "none"
    }
    else{
        hidep.style.display = "block"
    }
})

// ქულების არჩევა შექმენი select, სადაც იქნება ქულები 1-დან 10-მდე. არჩევის შეცვლისას პარაგრაფში გამოიტანე: შენი შეფასებაა: 8.
// ?

// შექმენი ორი input type="number", ორივეზე გამოიყენე change ივენთი და რომელიმეს შეცვლისას პარაგრაფში გამოიტანე მათი ჯამი.
// ?