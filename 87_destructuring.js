// let arr=[3,5,8,9,12,14]
// let[a, , b ,...rest]=arr
// console.log(a,b,rest)

// let arr=[3,5,8,9,12,14]
// let{a,b}={a:1,b:5}
// console.log(a,b)
// let arr1=[3,5,8]
// let obj1={...arr1 }
// console.log(obj1)

// function sum(v1,v2,v3){
//     return v1+v2+v3

// }
// console.log(sum(...arr1))
let obj2={
    name:"Harry",
    company:"XYZ",
    address:"mnc"
}

console.log({...obj2, name:"john"}) //values will be changed
// console.log({ name:"john" , ...obj2})  this will print the same object without changing value