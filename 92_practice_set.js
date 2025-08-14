// // let a = async(text)=>{
// //     return new Promise((resolve,reject)=>{
// //         setTimeout(()=>{
// //             resolve(text)
// //         },2000)
// //     })

// // }

// // (async()=>{
// // let text=await a("Hello")
// // console.log(text)
// // text=await a("World")
// // console.log(text)
// // }
// // )()

// // function sum(a,b,c){
// //     return (a+ b+c)/2
// // }
// // let x=[1,2,3]
// // console.log(sum(...x))

// const a = (text,n=2)=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(text)
//         },1000 *n)
//     })

// }

// (async()=>{

// let text=await a("Hello")
// console.log(text)
// text=await a("World")
// console.log(text)
// }
// )();
// // ; semicolon for IIFE line separtion
// (async()=>{

// let text=await a("I am resolve after 1 second", 1)
// console.log(text)
// text=await a("I am resolving after 4 seconds", 4)
// console.log(text)
// }
// )()

// function SimpleInterest(p, r, t) {
//   //   return  (p * r * t) / 100 ;
//   let si = (p * r * t) / 100;
//   return p + si;
// }
// console.log(SimpleInterest(1000, 5, 1));
