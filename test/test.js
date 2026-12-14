
const button = document.getElementById("shakeButton");
const button2 = document.getElementById("waspButton");
const button3 = document.getElementById("nightButton");


const fire = document.getElementById("fire");
const Wasp = document.getElementById("wasp");
const Night = document.getElementById("night");

function test() {
    button.classList.remove("shake");

    void button.offsetWidth;

    button.classList.add("shake");
}


function test1() {
    button2.classList.remove("shake");

    void button2.offsetWidth;

    button2.classList.add("shake");
}


function fireball() {
    fire.classList.remove("fireball");

    void fire.offsetWidth;

    fire.classList.add("fireball");
}


function wasp() {
    Wasp.classList.remove("wasp");

    void Wasp.offsetWidth;

    Wasp.classList.add("wasp");
    Wasp.classList.add("wasp");
    Wasp.classList.add("wasp");


}

function night() {

    void Night.offsetWidth;

    Night.classList.add("night");


}


// Vuurbal knop
button.addEventListener("click", function() {
    test();
    fireball();
});


// Wesp knop
button2.addEventListener("click", function() {
    test1();
    wasp();
});

button3.addEventListener("click", function() {
    console.log("hi");
    night();
})

