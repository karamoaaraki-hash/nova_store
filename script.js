let number = document.querySelector("#num");
let btns = document.querySelectorAll("#btn");
let list = document.querySelector(".new-list");
let btn = document.querySelector(".btn-new");

let count = 0;

btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        count++;
        number.innerHTML = count;
    })
})
btn.addEventListener("click",function(){
list.classList.toggle("active");

})
