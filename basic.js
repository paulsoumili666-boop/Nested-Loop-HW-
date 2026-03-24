let a=12

 a=13


console.log(a)


// var a=12

// var a=14

// console.log(a)


// const a=12

// console.log(a)



// function hello(item){
    
//     console.log(item)
    
//     {
//         console.log(item)
//     }
    
// }
// // console.log(item)
// hello(12)

// let a=12

// function hello(){
    
//     console.log(a)
    
//     {
//         console.log(a)
//     }
    
// }
//  console.log(a)
// hello(a)



// {
//     let a=12
    
//     console.log(a)
// }

// console.log(a)




// primitive and non-primitive 

// string,
// boolean,
// number,
// null,undefined,
// symbol,
// bigInt
 
 
//  array
//  object
//  function
 
 
 
//  let a=[1,2,3,4,5,6]
 
//  a.push(12,13)
 
//  console.log(a)

//  let a=[1,2,3,4,5,6]
 
//  a.pop()
 
//  console.log(a)



//  let a=[1,2,3,4,5,6]
 
//  a.shift()
 
//  console.log(a)




//  let a=[1,2,3,4,5,6]
 
//  a.unshift(17,38)
 
//  console.log(a)










//  let a=[1,2,3,4,5,6]
 
// // let b=a.slice(4,6)
// let b=a.slice(1,3)
 
//  console.log(b)



let a=[1,2,3,4,5,6]

// let b=a.splice(3,2,"Nill")
let b=a.splice(4,0,"nill")
console.log(a)









// let a=["nill","rupam","riya","sayan"]


// let b=a.filter((item,index)=>{
//     return item==="rupam"
// })
// console.log(b)



let a=[1,1,2,3,4,2,5]


let b=a.filter((item,index,arr)=>{
    return arr.indexOf(item)==index
})
console.log(b)

// function parent(item){
//     return item+" " + " " + "parent"
// }

// function child(item){
//     return item
// }
// console.log(parent(child("Nill")))




// let a=()=>{
    
// }

// a()

()=>{
    
}


// function hello(){
    
// }

// hello()

// function(){
    
// }