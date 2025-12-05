var productcontainer = document.getElementById("product")
var search = document.getElementById("search")
var productlist = productcontainer.querySelectorAll("div")

search.addEventListener("keyup",()=>{
    var enteredtext = event.target.value.toUpperCase()

    for (var i=0;i<productlist.length;i++){
        var productname = productlist[i].querySelector("p").textContent
        if(productname.toUpperCase().indexOf(enteredtext) < 0){
            productlist[i].style.display="none"
        }
        else{
            productlist[i].style.display="block"
        }
    }
})