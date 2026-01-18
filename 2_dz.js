var son = +prompt("Kvadrat tomonlarini kiriting")
while (isNaN(son) || son == 0)
    son = +prompt("Iltimos kvadrat tomonini kiriting")
let chess =""
for (let i = 0; i < son; i++) {
    for (let j = 0; j < son; j ++) {
        if(i==j ){
            chess+='[*]'
        } else{
            chess +='   '
        }
    }
    console.log(chess);
    chess= ''

}
