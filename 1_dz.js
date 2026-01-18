var son = +prompt("Qo`larning sonini kiriting")
while (isNaN(son) || son == 0)
    son = +prompt("Iltimos son kirirting")
let qoylar = ""
let raqam=0
let brcha=""
for (let i = 0; i < 1; i++) {
    for (let a = 0; a <son; a++) {
        if(raqam>=1)
        {
        raqam++
        qoylar+=" qo`ylar... "
        }
        else
        {
        raqam++
        qoylar+=" qo`y... "
        }
        brcha+=raqam+qoylar
        qoylar=""
    }
    console.log(`${brcha}`)
    
}