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

// Variable: burgerMenu
// Variable names: 
// Variable value: querySelector('.burger-menu')
// Operator: None
// Function: querySelector
// Parameters: None
// Return: None
// Arguments: 
const burgerMenu = document.querySelector('.burger-menu');
// console.log(burgerMenu)
burgerMenu.addEventListener("click", openMenu);

// Variable: None
// Variable names: None
// Variable value: None
// Operator: None
// Function: 
// Parameters: None
// Return: None
// Arguments: 
function openMenu() {
    // console.log("hallo, ik ben bla")
    document.querySelector('nav').classList.toggle('burger-menu-active')
}

// Variables: 
// Variable names: 
// Variable value: 
// Operator: None
// Function: 
// Parameters: 
// Return: 
// Arguments: 