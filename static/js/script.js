// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    if (navLinks.style.display === "flex") {

        navLinks.style.display = "none";

    } else {

        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "75px";
        navLinks.style.right = "5%";
        navLinks.style.background = "white";
        navLinks.style.padding = "20px";
        navLinks.style.borderRadius = "10px";
        navLinks.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.1)";
    }

});


// ================= NAVIGATION =================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.style.display = "none";

    });

});


// ================= WELCOME MESSAGE =================

console.log(
    "Welcome to the Digital Knowledge Repository!"
);