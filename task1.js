const dovod = "довод";
let polidrom = dovod.replace();
let i = 0;
let j = polidrom.length-1;
while (i!=j){
    if(polidrom[i].toUpperCase() != polidrom[j].toUpperCase()){
        console.log(`Слово ${dovod} не является полидромом`);
        break;
    }
    i +=1;
    j -=1;
    if(i===j || i<j){
        console.log(`Слово ${dovod} является полидромом`);
        break;
    }
}