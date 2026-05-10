let nome = "Tiago"
let xp = 6520 
let nivel = ""

for (let i = 0; i < 1; i++) {  

    if (xp <= 1000) {
        nivel = "Ferro"
    }
    else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze"
    }
    else if (xp >= 2001 && xp <= 3000) {
        nivel = "Prata"
    }
    else if (xp >= 3001 && xp <= 5000) {
        nivel = "Ouro"
    }
    else if (xp >= 5001 && xp <= 7000) {
        nivel = "Platina"
    }
    else if (xp >= 7001 && xp <= 8000) {
        nivel = "Ascendente"
    }
    else if (xp >= 8001 && xp <= 9000) {
        nivel = "Imortal"
    }
    else {
        nivel = "Radiante"
    }
}     

console.log("O jogador " + nome + " tem " + xp +  "XP e está no nivel " + nivel  )


 
    