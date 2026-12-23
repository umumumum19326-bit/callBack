let dIv=document.getElementById("first")
let btnY=document.getElementById("btnyellow")
let btnR=document.getElementById("btnred")

let yellowAlert=()=>{
 console.log("Box is yellow")

}

let redAlert=()=>{
 console.log("BOx is Red")
}

btnY.addEventListener("click", function(){

    dIv.setAttribute("class","box yellow")

    yellowAlert();

})

btnR.addEventListener("click",()=>{
    dIv.setAttribute("class","box red")
    redAlert()
})
