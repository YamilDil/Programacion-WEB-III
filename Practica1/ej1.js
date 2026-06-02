function contar(texto){
    texto = texto.toLowerCase();
    let la = 0
    let le = 0
    let li = 0
    let lo = 0
    let lu = 0

    for (let letra of texto){
      if ("aeiou".includes(letra)) {
        if(letra == 'a'){la = la + 1;}
        else if(letra == 'e'){le = le + 1;}
        else if(letra == 'i'){li = li + 1;}
        else if(letra == 'o'){lo = lo + 1;}
        else if(letra == 'u'){lu = lu + 1;}
    }
  }
  return {a: la, e: le, i: li, o: lo, u: lu}

}
let obj = contar("euforia")

console.log(obj)