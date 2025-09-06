// _______________________SPREAD__________________________
console.log("_______________________SPREAD__________________________")
function sumOfTwo(a,b){
    return a+b;
}

let arr= [2,3];
console.log(sumOfTwo(...arr))
console.log(sumOfTwo(...[2,5]))

// _______________________REST__________________________
console.log("_______________________REST__________________________")
function sumOfMany(...args){
    let sum=0;
    for(let arg of args){
        sum+=arg
    }
    return sum
}
console.log(sumOfMany(1,2,3,3,5));
let arr2 = [4,5,6,6,1]
console.log(sumOfMany(...arr2));
// ---------------------EXTRA in REST-------------------------
console.log("_______________________EXTRA in REST__________________________")
    //=>Suppose you want to do some other operations in with first 2 elements and rest you want to add
function sumAndProduct(a,b,...args){
    let product = a*b;
    let sum=0;
    for(let arg of args){
        sum+=arg
    }
    return [product,sum]
}
console.log(`[SUM, PRODUCT] = ${sumAndProduct(1,2,3,3,5)}`);
let arr3 = [4,5,6,6,1]
console.log(`[SUM, PRODUCT] = ${sumAndProduct(...arr3)}`)