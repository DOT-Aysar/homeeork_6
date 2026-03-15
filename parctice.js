let x = 5
console.log(x);
var y = 6
const z = 7

let aysarEftaiha ="aysar_eftaiha"

const printName = function(name){ //exepression func

console.log(name)
}

printName(aysarEftaiha)


function printN(name){//declaration func 
    console.log(name)
}


const multiply = function(num1,num2){

return  num1*num2;
}

var ans = multiply(2,2)
console.log(ans)


let a = 10
let s = a

console.log(a)


console.log(5===5)

let person = "aysar"

const updateName = function(newName){

person = newName
return person
}

const value1 = "off"
const toggle = function(val){
if(val==value){
    val="on"
}else{
    val="off"
}
return val
}


const toggleClosure = function(val){
const value = "off"
 return function(){
    if(val ==value){
        val ="on"
    }else{
        val ="off"
    }
    return val
 }
 
}
 const iss =  toggleClosure()
console.log(iss())

const value = 10

console.log("value" , value)

const array  = ["aysar", "dandoon","dddkmfm"]
console.log(array[0])
console.log(array[1])

const vars = ['aas','dcmd','ckvnd']
console.log(vars[0])
vars[0]=10
console.log(vars[0])
console.log(vars)



const nested  = [["aysar","dounia","dncjnj"],["efatiha","derouach","hfhffh"]]

console.log(nested[0][0],nested[1][0])
console.log(nested[0][1],nested[1][1])


const cart = ["item1","item2","item3"]

cart.push("item4")
console.log(cart)
cart.pop();
console.log(cart)
cart.unshift("item0")
console.log(cart)
cart.shift()
console.log(cart)
cart.reverse()
console.log(cart)
console.log(cart.join(" "))//for adding them together 
//-----------------------------------------------------------------------
const obj ={
    key : "lkflvn"
}

const user = { 
name : "aysar",
email : "aysarsg@rmail.com",
age : 20,
arr : ["eee","efdc","dcmd"],
fav: {
    name : "item",
    docs : "sios"
}
}

console.log(user["email"])
console.log(user.arr[0])
user.name = "yamin";
console.log(user)

let step  = 0

while(step<5){
    console.log(step)
    step++
}

for(let i =5;i>0;i--){
console.log(i)
}


const array2 = ["ays","sts","dmt"]

for (let i =0;i<array2.length;i++){
    console.log(array2[i])
}

const item = { 
id : "1",
name : "item",
image : "image"
}

for (const key in item){
 console.log(item[key])
}


const recursion = function (num){

    if(num > 0){
        return console.log("done")
    }
    return recursion(num-1)
}
recursion(3)