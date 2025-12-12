let images=document.querySelectorAll("#slider_container>img")
// console.log(images)
let index=0
function showimage(){
    images.forEach((img,i)=>{
     img.classList.toggle("non-active",i!==index)
    })
}

let right=document.getElementById("right_arrow")
right.addEventListener("click",()=>{
index++
if(index>=images.length){
    index=0
}
showimage()
})

let left=document.getElementById("left_arrow")
left.addEventListener("click",()=>{
    index--;
    if(index<0){
        index=images.length-1
    }
    showimage()
})
showimage()