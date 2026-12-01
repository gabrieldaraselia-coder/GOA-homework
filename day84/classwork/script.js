const input1 = document.getElementById("input1")
const input2 = document.getElementById("input2")

const p1 = document.getElementById("p1")
const p2 = document.getElementById("p2")

input1.addEventListener("change", (event) =>{
    p1.innerHTML=event.target.value
})

input2.addEventListener("change", (event) =>{
    p2.innerHTML=event.target.value
})

const selectElement = document.getElementById("citySelect")
const resultParagraph = document.getElementById("result")
selectElement.addEventListener("change", (event) => {
const selectedCity = selectElement.value
resultParagraph.textContent = "შენ აირჩიე " + selectedCity + "."
})