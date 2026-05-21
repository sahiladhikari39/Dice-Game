function randomNumber (){
    number = Math.floor(Math.random() * 6);
    return number
}

let pictures = ["./images/dice1.png", "./images/dice2.png", "./images/dice3.png", "./images/dice4.png", "./images/dice5.png", "./images/dice6.png",]

let randomNumber1 = randomNumber()
let randomNumber2 = randomNumber()
document.getElementsByClassName("img1")[0].setAttribute("src", pictures[randomNumber1]); 
document.getElementsByClassName("img2")[0].setAttribute("src", pictures[randomNumber2]); 


if (randomNumber1 > randomNumber2){
    document.querySelector("h1").textContent = "Player 1 won!"
}else if (randomNumber2 > randomNumber1){
    document.querySelector("h1").textContent = "Player 2 won!"
}else {
    document.querySelector("h1").textContent = "It's a draw!"
}