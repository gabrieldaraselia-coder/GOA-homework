const button = document.getElementById('showBtn')
const outputParagraph = document.getElementById('output')
let userInput = prompt('შეიყვანეთ ტექსტი:')

button.addEventListener('click', function() {
    outputParagraph.textContent = userInput
})