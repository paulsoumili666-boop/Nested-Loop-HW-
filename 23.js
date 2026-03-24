
let a = [{
    name:"Soumili",
    address:"Kolkata",
    hobby:"Singing",
    skills:"communication"
    
},
{
    name:"Soumili",
    address:"Kolkata",
    hobby:"Singing",
    skills:"communication"
    
}
]
for (i=0;i<a.length;i++)
{
    console.log(a[i].name)
    console.log(a[i].address)
    for(let j=0;j<a[i].hobby.length;j++){
        console.log(a[i].hobby[j])
    }
    for(let k=0;k<a[i].skills.length;k++){
        console.log(a[i].skills[k])
    }
}
