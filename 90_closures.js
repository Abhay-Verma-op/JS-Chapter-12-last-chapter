message="Good global"
function hello1(){
let  message="Good Morning"
// {
    // let message="Good Afternoon"
    console.log("Hello 1:" + message)
// }
// console.log(message)
let c=function hello2(){
    console.log("Are you c " + message)
}
return c
}
c=hello1()
c()