const size = 3;
let result = '';
for (let i=0; i<size; i++){
    for(let j = 0; j<size; j++){
        // Если сумма индексов четная - ставим 'x', иначе 'o'
        if((i+j)%2 === 0){
            result +='x';
        }
        else{
            result += 'o';
        }
    }
    result += '\n';
}
console.log(result);