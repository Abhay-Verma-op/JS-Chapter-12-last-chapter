// const sayHello=(name,Greetings)=>console.log(Greetings + " Hello " + name)  // ; console.log("Oye Raju")

// sayHello("Harry", "Good Afternoon" )

const x={
    name:"Harry",
    role:"Js developer",
    exp: 30,
    show: function(){
        // inside the function this is the object those refers to the x
        // let that=this  // trick
        // console.log(this)
        setTimeout(()=>{
            console.log(`The name is ${this.name}\nand the role is ${this.role}`) //they show window object
            // but when we use arrow function they take this i mean x object from our lexical parents
            // they take this from our parents
            // arrow function use lexical this
            //and thats called it is lexical this

        },2000)
        // first time this refers to the object x
    }
}
x.show()