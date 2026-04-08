import pagination from "./db/pages.js"

const carousel = document.getElementById("carousel")

const bannersScroll = {
    1: "0dvw",
    2: "calc(-100dvw + 20px)"
}

let bannersIndex = 1;

setInterval(() => {
    carousel.style.marginLeft = bannersScroll[bannersIndex];

    bannersIndex++;
    if (bannersIndex > 2) {
        bannersIndex = 1;
    }
}, 9000);


const navegation = document.querySelectorAll(".select-page");

navegation.forEach(newPage => {
    newPage.addEventListener("click", () => {
        alterPage(newPage.dataset.page);
    });
});


let actualPage = "home";
const voltar = document.querySelector(".voltar")


voltar.addEventListener("click",()=>{
    alterPage("home")
})

function alterPage(newSelectedPage) {
    const pages = document.querySelector("#pages");

    pages.querySelectorAll(".page").forEach(page => page.remove());

    if (newSelectedPage !== "home" && newSelectedPage !== actualPage) {

        voltar.style.display = "flex"

        document.body.scroll.overflow = "hidden";

        pages.insertAdjacentHTML("beforeend", pagination[newSelectedPage]);
        actualPage = newSelectedPage;
    } else {
        voltar.style.display = "none"

        document.body.scroll.overflow = "auto";

        actualPage = "home";
    }
}