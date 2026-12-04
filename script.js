// Ik maak een constante voor de querySelector
// const burgerMenu = document.querySelector('nav [aria-label="burger-menu"] a')

// Roep de link aan
// burgerMenu.addEventListener("click", openMenu)

// Laat een class togglen
// function openMenu() {
//     burgerMenu.classList.toggle("burger-menu-active")
// }
 
// Link selecteren
//document.querySelector('a').addEventListener("click", function() {
    // Class toevoegen aan nav
   // document.querySelector('nav').classList.toggle("burger-menu-active") 
// })


const burgerMenu = document.querySelector('.burger-menu');
// console.log(burgerMenu)
burgerMenu.addEventListener("click", openMenu);

function openMenu() {
    console.log("hallo, ik ben bla")
    document.querySelector('nav').classList.toggle('burger-menu-active')
}