
let searchinput=document.getElementById("searchinput")
let productcards=document.querySelectorAll(".product_card")
// console.log(searchinput)
// console.log(productcards)
searchinput.addEventListener("input",()=>{
    let searchvalue=searchinput.value.toLowerCase()
    productcards.forEach((card)=>{
    let productname=card.querySelector("h1").innerText.toLowerCase()
    if(productname.includes(searchvalue)){
        card.style.display="flex"
    }
    else{
        card.style.display="none"
    }
    })

let productcontainers=document.querySelectorAll(".products")
productcontainers.forEach((productcontainer)=>{
let cards=productcontainer.querySelectorAll(".product_card")
let count=0
cards.forEach((card)=>{
    if(card.style.display=="flex"){
        count++
    }
})
if(count==0){
    productcontainer.style.display="none"
}
else{
    productcontainer.style.display="block"
}
})
})

let cart=[]
let cartquantity=document.getElementById("cart_quantity")
let cartprice=document.getElementById("cart_price")
let slidebar=document.getElementById("slidebar_container")
productcards.forEach((card)=>{
let productname=card.querySelector("h1").innerText
let productimage=card.querySelector("img").src
let productprice=parseFloat(card.querySelector("p").innerText.replace("₹",""))
let minusbtn=card.querySelector(".minus_btn")
let cardquantity=card.querySelector(".card_quantity")
let plusbtn=card.querySelector(".plus_btn")
let cardcarticon=card.querySelector(".card_details2>p")

cardcarticon.addEventListener("click",()=>{
    slidebar.style.right="0px"
    renderslidebar()
})
function updateNavbar(){
    let totalqty=0
    let totalprice=0
    cart.forEach((item)=>{
        totalqty+=item.qty
        totalprice+=item.price*item.qty
    })
    cartquantity.innerText=totalqty
    cartprice.innerText=`₹${totalprice.toFixed(2)}`
}
function updatecart(name,price,qty){
    let existing=cart.find(item=>item.name==name)
    if(existing){existing.qty=qty
        if(qty==0){
            cart=cart.filter(item=>item.name!==name)
        }
    }else{
        cart.push({name,price,qty, image:productimage})
    }
    localStorage.setItem("cart",JSON.stringify(cart))
    updateNavbar()
}
plusbtn.addEventListener("click",()=>{
let qty=parseInt(cardquantity.innerText)
qty++
cardquantity.innerText=qty
updatecart(productname,productprice,qty)
renderslidebar()
})
minusbtn.addEventListener("click",()=>{
let qty=parseInt(cardquantity.innerText)
if(qty>0)qty--
cardquantity.innerText=qty
updatecart(productname,productprice,qty)
renderslidebar()
})

})


let carticon=document.querySelector("#nav_three>i")
let slidebar2=document.getElementById("slidebar2")
let closebtn=document.querySelector("#slidebar1>p")
let totalprice=document.querySelector("#slidebar3>h2>span")

carticon.addEventListener("click",()=>{
    slidebar.style.right="0px"
    renderslidebar()
})
closebtn.addEventListener("click",()=>{
    slidebar.style.right="-350px"
})

function renderslidebar(){
    slidebar2.innerHTML=""
    if(cart.length==0){
        slidebar2.innerHTML=`<p style=margin:20px> Your Cart is Empty </p>`
        totalprice.innerText="0.00"
        return
    }
    let total=0
    cart.forEach((item)=>{
        total += item.price*item.qty
        let itemdiv=document.createElement("div")
        itemdiv.classList.add("cart_item")
        itemdiv.innerHTML=`
        <div class=cart_item1>
        <img src=${item.image} alt=${item.name} height=100 width=120>
        </div>
        <div class=cart_item2>
        <h2>${item.name}</h2>
        <p>₹${item.price}</p>
        <div class=cart_item2_details>
        <p class=cart_minus_btn>-</p>
        <p class=cart_item_quantity>${item.qty}</p>
        <p class=cart_plus_btn>+</p>
        <p class=cart_delete_btn><i class="fa-regular fa-trash-can"></i></p>
        </div>
        </div>
        `
        slidebar2.append(itemdiv)
        
        let deletebtn=itemdiv.querySelector(".cart_delete_btn")
        deletebtn.addEventListener("click",()=>{
            cart=cart.filter(existingitem=>existingitem.name!==item.name)
            renderslidebar()
            let totalqty=0
    let totalprice=0
    cart.forEach((item)=>{
        totalqty+=item.qty
        totalprice+=item.price*item.qty
    })
    cartquantity.innerText=totalqty
    cartprice.innerText=`₹${totalprice.toFixed(2)}`
    localStorage.setItem("cart",JSON.stringify(cart))
    let allcards=document.querySelectorAll(".product_card")
    allcards.forEach((card)=>{
        let name=card.querySelector("h1").innerText
        if(name==item.name){
            let quantity=card.querySelector(".card_quantity")
            quantity.innerText=0
        }
    })
        })

        totalprice.innerText=total.toFixed(2)
    })
}
let checkoutBtn = document.getElementById("checkout_btn")
checkoutBtn.addEventListener("click",()=>{
  location.href="Checkout.html"
})
