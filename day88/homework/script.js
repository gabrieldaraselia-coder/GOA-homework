// N1
let buttons = document.querySelectorAll(".btn1")

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    buttons[i].innerText = "Clicked!"
  })
}

// N2
let scores = document.querySelectorAll(".score")

for (let i = 0; i < scores.length; i++) {
  let scoreValue = Number(scores[i].innerText)

  if (scoreValue > 50) {
    scores[i].style.color = "green"
  } else {
    scores[i].style.color = "red"
  }
}

// N3
let images = document.querySelectorAll(".img-task3")

for (let i = 0; i < images.length; i++) {
  images[i].style.width = "150px"
  images[i].style.height = "150px"

  if (i % 2 !== 0) {
    images[i].style.border = "4px solid blue"
  }
}

// N4
let tasks = document.querySelectorAll(".task")

for (let i = 0; i < tasks.length; i++) {
  tasks[i].addEventListener("click", function() {
    if (tasks[i].style.textDecoration === "line-through") {
      tasks[i].style.textDecoration = "none"
    } else {
      tasks[i].style.textDecoration = "line-through"
    }
  })
}

// N5
let products = document.querySelectorAll(".product-box")
let hideBtn = document.getElementById("hideBtn")

hideBtn.addEventListener("click", function() {
  for (let i = 0; i < products.length; i++) {
    if (i % 2 === 0) {
      products[i].style.display = "none"
    }
  }
})

// N6
let imgs = document.querySelectorAll(".selectable-img")

for (let i = 0; i < imgs.length; i++) {
  imgs[i].addEventListener("click", function() {
    for (let j = 0; j < imgs.length; j++) {
      imgs[j].style.border = "none"
    }
    imgs[i].style.border = "5px solid red"
  })
}

// N7
let prices = document.querySelectorAll(".price")
let discountBtn = document.getElementById("discountBtn")

discountBtn.addEventListener("click", function() {
  for (let i = 0; i < prices.length; i++) {
    let oldPrice = Number(prices[i].innerText)
    let newPrice = oldPrice - (oldPrice * 0.20)
    prices[i].innerText = newPrice
  }
})

// N8
let paragraphs = document.querySelectorAll(".text-item")

document.getElementById("smallBtn").addEventListener("click", function() {
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.fontSize = "12px"
  }
})

document.getElementById("mediumBtn").addEventListener("click", function() {
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.fontSize = "18px"
  }
})

document.getElementById("largeBtn").addEventListener("click", function() {
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.fontSize = "26px"
  }
})