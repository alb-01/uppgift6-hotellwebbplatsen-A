var nav = document.getElementById("main-nav");
var toggle = document.querySelector(".nav-toggle");

toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
});
