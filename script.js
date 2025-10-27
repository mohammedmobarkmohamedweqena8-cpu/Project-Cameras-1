var Itm1=document.getElementById("name")
document.getElementById("button5").addEventListener("click", function(){
    localStorage.setItem("username",Itm1.value)
})

var Itm2=document.getElementById("email")
document.getElementById("button5").addEventListener("click", function(){
    localStorage.setItem("email",Itm2.value)
})

var Itm3=document.getElementById("subject")
document.getElementById("button5").addEventListener("click", function(){
    localStorage.setItem("subject",Itm3.value)
})

var Itm4=document.getElementById("message")
document.getElementById("button5").addEventListener("click", function(){
    localStorage.setItem("message",Itm4.value)
})




// var bg1 = document.createElement("button5");
// bg1.onclick = function() {
//   window.location="bg1/index.html";
// }


// var LM1 = document.createElement("button");
// var LM2 = document.createTextNode("SUBMIT"); 
// LM1.appendChild(LM2); 
// document.body.appendChild(LM1);

// LM1.onclick = function() {
//   window.location="bg1/index.html";
// }

