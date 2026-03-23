let shopSound = new Audio("sounds/shop.mp3")
shopSound.volume = 0.1

let buySound = new Audio("sounds/buy.mp3")
buySound.volume = 0.5

let span = document.querySelector("#spanCount")
let tapArea = document.querySelector("#tapArea")
 let alertik = document.createElement("div")
 let body = document.querySelector("body")
let count = 0



// Якщо є збережений рахунок у localStorage — завантажуємо його
if (localStorage.getItem("count")) {
  count = parseInt(localStorage.getItem("count"))
}

// Функція для вибору картинки та ліміту
function getLevelData(count) {
  if (count > 300000000) return { img: "img/15.webp", limit: 1000000000 }
  if (count > 100000000) return { img: "img/14.png", limit: 300000000 }
  if (count > 50000000) return { img: "img/13.png", limit: 100000000 }
  if (count > 30000000) return { img: "img/12.png", limit: 50000000 }
  if (count > 15000000) return { img: "img/11.png", limit: 30000000 }
  if (count > 5000000) return { img: "img/10.png", limit: 15000000 }
  if (count > 1000000) return { img: "img/9.png", limit: 5000000 }
  if (count > 500000) return { img: "img/8.png", limit: 1000000 }
  if (count > 100000) return { img: "img/7.png", limit: 500000 }
  if (count > 50000) return { img: "img/6.webp", limit: 100000 }
  if (count > 15000) return { img: "img/5.webp", limit: 50000 }
  if (count > 1000) return { img: "img/4.webp", limit: 15000 }
  if (count > 200) return { img: "img/3.png", limit: 1000 }
  if (count > 25) return { img: "img/2.png", limit: 200 }
  return { img: "img/1.webp", limit: 25 }
}

// Створюємо картинку і ставимо відповідну
let img = document.createElement("img")
img.classList.add("capy1")
tapArea.append(img)

// Функція оновлення span
function updateSpan(limit) {
  span.innerHTML = "рахунок: " + count + "/" + limit
}

// Оновлюємо при завантаженні
let startData = getLevelData(count)
img.src = startData.img
updateSpan(startData.limit)

let randomPlace 

function getClickValue(count) {
  if (count > 300000000) return 60000
  if (count > 100000000) return 50000
  if (count > 50000000) return 25000
  if (count > 30000000) return 15000
  if (count > 15000000) return 5000
  if (count > 5000000) return 2500
  if (count > 1000000) return 1000
  if (count > 500000) return 500
  if (count > 100000) return 125
  if (count > 50000) return 100
  if (count > 15000) return 80
  if (count > 1000) return 50
  if (count > 200) return 5
  if (count > 25) return 2
  return 1
}
function f1() {

  let clickValue = getClickValue(count)
  count += clickValue

  randomPlace = Math.floor(Math.random() * 90)

  let sixseven = document.createElement("h5")
  if(count<1000000){
    sixseven.innerHTML = "+" + clickValue
  }else if(count>1000000){
 sixseven.innerHTML = "+" + (clickValue /1000) +"K"
  }else if(count>5000000){
 sixseven.innerHTML = "+" + (clickValue /2.500) +"K"
  }else if(count>15000000){
 sixseven.innerHTML = "+" + (clickValue /5000) +"K"
  }else if(count>30000000){
 sixseven.innerHTML = "+" + (clickValue /15000) +"K"
  }else if(count>50000000){
 sixseven.innerHTML = "+" + (clickValue /2.5000) +"K"
  }else if(count>100000000){
 sixseven.innerHTML = "+" + (clickValue /50.000) +"K"
  }else if(count>300000000){
 sixseven.innerHTML = "+" + (clickValue /60.000) +"K"
  }
  
  tapArea.append(sixseven)

  sixseven.style.left = randomPlace + "%"

  let levelData = getLevelData(count)
  img.src = levelData.img
  updateSpan(levelData.limit)

  localStorage.setItem("count", count)
}

let auto1 = false
let auto2 = false
let auto3 = false
let auto4 = false
let auto5 = false
let holdClick = false
let isHolding = false


if (localStorage.getItem("auto1")) {
  auto1 = true
}

if (localStorage.getItem("auto2")) {
  auto2 = true
}

if (localStorage.getItem("auto3")) {
  auto3 = true
}

if (localStorage.getItem("auto4")) {
  auto4 = true
}

if (localStorage.getItem("auto5")) {
  auto5 = true
}

if (localStorage.getItem("holdClick")) {
  holdClick = true
}

img.onclick = f1

setInterval(function(){

  if(auto1){
    count += 100
  }

  if(auto2){
    count += 1000
  }

  if(auto3){
    count += 10000
  }

  if(auto4){
    count += 100000
  }

  if(auto5){
  count += 1000000
}

  let levelData = getLevelData(count)
  img.src = levelData.img
  updateSpan(levelData.limit)

  localStorage.setItem("count", count)

},1000)

function openshop(){

  shopSound.currentTime = 0
  shopSound.play()

    alertik.classList.add('alertik')
    body.prepend(alertik)
    
    alertik.innerHTML= `
<h1>SHOP</h1>

<div class="shopItem">
  <p> Автоклікер 1.0</p>
  <p>+100 / сек</p>
  <p>Ціна: 100K</p>
  <button class="buy1">${auto1 ? "Куплено" : "Купити"}</button>
  <button class="reset1">Reset</button>
</div>

<div class="shopItem">
  <p>⚡ Автоклікер 2.0</p>
  <p>+1K / сек</p>
  <p>Ціна: 5M</p>
  <button class="buy2">${auto2 ? "Куплено" : "Купити"}</button>
</div>

<div class="shopItem">
  <p>🔥 Автоклікер 3.0</p>
  <p>+10K / сек</p>
  <p>Ціна: 30M</p>
  <button class="buy3">${auto3 ? "Куплено" : "Купити"}</button>
</div>

<div class="shopItem">
  <p>💎 Автоклікер 4.0</p>
  <p>+150K / сек</p>
  <p>Ціна: 500M</p>
  <button class="buy4">${auto4 ? "Куплено" : "Купити"}</button>
</div>

<div class="shopItem">
  <p>👑 Автоклікер 5.0</p>
  <p>+1M / сек</p>
  <p>Ціна: 1B</p>
  <button class="buy5">${auto5 ? "Куплено" : "Купити"}</button>
</div>

<div class="shopItem">
  <p>🖐 Зажим</p>
  <p>+10  (утримання)</p>
  <p>Ціна: 10M</p>
  <button class="buyHold">${holdClick ? "Куплено" : "Купити"}</button>
</div>

<button class="delet">Exit</button>
`

document.querySelector(".reset1").onclick = resetAuto1

    document.querySelector(".delet").onclick = deleteAlert

    if(!auto1){
      document.querySelector(".buy1").onclick = buyAuto1
    }

    if(!auto2){
      document.querySelector(".buy2").onclick = buyAuto2
    }

    if(!auto3){
      document.querySelector(".buy3").onclick = buyAuto3
    }

    if(!auto4){
      document.querySelector(".buy4").onclick = buyAuto4
    }

    if(!auto5){
  document.querySelector(".buy5").onclick = buyAuto5
}

if(!holdClick){
  document.querySelector(".buyHold").onclick = buyHold
}

}

function resetAuto1(){

  auto1 = false
  localStorage.removeItem("auto1")

  document.querySelector(".buy1").innerHTML = "Купити"
}

document.querySelector('.shop').onclick = openshop;

function deleteAlert(){
alertik.remove(alertik)  
}

function buyAuto1(){

  if(count >= 100000){

    count -= 100000
    auto1 = true

    localStorage.setItem("auto1", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buy1") // 🔥 ДОДАТИ

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("100K", btn)
  }

}

function buyAuto2(){

  if(count >= 5000000){

    count -= 5000000
    auto2 = true

    localStorage.setItem("auto2", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buy2") // 🔥 ДОДАТИ

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("5M", btn)
  }

}

function buyAuto3(){

  if(count >= 30000000){

    count -= 30000000
    auto3 = true

    localStorage.setItem("auto3", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buy3") // 🔥 ДОДАТИ

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("30M", btn)
  }

}

function buyAuto4(){

  if(count >= 500000000){

    count -= 500000000
    auto4 = true

    localStorage.setItem("auto4", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buy4") // 🔥 ДОДАТИ

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("500M", btn)
  }

}

function buyAuto5(){

  if(count >= 1000000000){

    count -= 1000000000
    auto5 = true

    localStorage.setItem("auto5", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buy5")

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("1B", btn)
  }

}

function buyHold(){

  if(count >= 10000000){

    count -= 10000000
    holdClick = true

    localStorage.setItem("holdClick", true)
    localStorage.setItem("count", count)

    let btn = document.querySelector(".buyHold")

    btn.innerHTML = "Куплено"

buySound.currentTime = 0
buySound.play()

    moneyBoom(btn)
    showMinus("10M", btn)
  }

}

function moneyBoom(btn){

  let rect = btn.getBoundingClientRect()

  for(let i=0;i<15;i++){
    let m = document.createElement("div")
    m.classList.add("money")
    m.innerHTML = "💰"

m.style.left = rect.left + window.scrollX + rect.width/2 + "px"
m.style.top = rect.top + window.scrollY + rect.height/2 + "px"

    let x = (Math.random() - 0.5) * 200
    let y = (Math.random() - 0.5) * 200

    m.style.setProperty('--x', x + "px")
    m.style.setProperty('--y', y + "px")

    document.body.append(m)

    setTimeout(()=>m.remove(),1000)
  }

}

function showMinus(amount, btn){

  let rect = btn.getBoundingClientRect()

  let t = document.createElement("div")
  t.classList.add("money")
  t.classList.add("minus")

  t.innerHTML = "-" + amount   // 🔥 ВАЖЛИВО

t.style.left = rect.left + window.scrollX + "px"
t.style.top = rect.top + window.scrollY + "px"

  t.style.setProperty('--x', "0px")
t.style.setProperty('--y', "-150px")

  document.body.append(t)

  setTimeout(()=>t.remove(),1000)
}

setInterval(function(){

  if(isHolding && holdClick){
    count += 10

    let levelData = getLevelData(count)
    img.src = levelData.img
    updateSpan(levelData.limit)

    localStorage.setItem("count", count)
  }

},10)

img.addEventListener("mousedown", function(){
  isHolding = true
})

document.addEventListener("mouseup", function(){
  isHolding = false
})

let musicStarted = false

document.body.addEventListener("click", function(){
  if(!musicStarted){
    let music = document.getElementById("bgMusic")
    music.volume = 0.3
    music.play().catch(()=>{})
    musicStarted = true
  }
})