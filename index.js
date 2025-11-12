let button = document.querySelector(".button");

button.addEventListener("click",()=>{
  button.classList.add("active");


  setTimeout(()=>{
   button.classList.remove("active");
   document.querySelector("i").classList.replace("fa-cloud-arrow-down","fa-lock-open")
   document.querySelector(".button-text").innerHTML = "Completed";
  },6000)
}) 