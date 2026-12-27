const snake = document.querySelector(".snake");

if (snake) {
    const GIF_DURATION = 3920;
    const staticSrc = snake.src.replace("BellaGrace_inline.gif", "BellaGrace_static_black.png");
    new Image().src = staticSrc;

    window.addEventListener("load", () => {
        setTimeout(() => {
            snake.src = staticSrc;
        }, GIF_DURATION);
    });
}

// image slideshow //

function makeSlideshow(boxId, path, imgList) {
    let box = document.querySelector(boxId);
    if (!box) {
        return;
    }

    let img = box.querySelector("img");
    let counter = box.querySelector(".counter");
    let index = 0;

    function showSlide(step) {
        index = (index + step + imgList.length) % imgList.length;
        let base = path + imgList[index];
        img.src = base + "_490.jpg";
        img.srcset = base + "_980.jpg 2x";
        img.alt = imgList[index] + " fashion design";
        counter.textContent = (index + 1) + " / " + imgList.length;
    }

    box.querySelector(".prev").addEventListener("click", function () { showSlide(-1); });
    box.querySelector(".next").addEventListener("click", function () { showSlide(1); });

    showSlide(0);
}

makeSlideshow("#pisces-show", "../../images/pieces/", ["pisces1", "pisces2"]);
makeSlideshow("#eros-show", "../../images/pieces/", ["eros1", "eros2", "eros3"]);
makeSlideshow("#aphrodite-show", "../../images/pieces/", ["aphrodite1", "aphrodite2", "aphrodite3"]);
makeSlideshow("#biomorph-show", "../../images/pieces/", ["biomorph1", "biomorph2", "biomorph3"]);
makeSlideshow("#neothane-show", "../../images/pieces/", ["neothane1", "neothane2", "neothane3", "neothane4"]);
makeSlideshow("#subconscious-show", "../../images/pieces/", ["subconscious1", "subconscious2", "subconscious3", "subconscious4"]);
makeSlideshow("#madHatter-show", "../../images/pieces/", ["MadHatter1", "MadHatter2", "MadHatter3"])
makeSlideshow("#metaluna-show", "../../images/pieces/", ["metaluna1", "metaluna2", "metaluna3"])
makeSlideshow("#luminary-show", "../../images/pieces/", ["luminary1", "luminary2", "luminary3"])
makeSlideshow("#longing-show", "../../images/pieces/", ["longing1", "longing2", "longing3", "longing4"])

// favicon //

let favicon = document.querySelector('link[rel="icon"]');
let darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function setFavicon() {
    if (!favicon) {
        console.log("no favicon");
        return;
    }
    let color = "black";
    if (darkQuery.matches) {
        console.log("isDarkMode=true");
        color = "white";
    }
favicon.href = favicon.href.replace(/_(white|black)\.png/, "_" + color + ".png");}
        console.log("href=" + favicon.href);

setFavicon();
darkQuery.addEventListener("change", setFavicon);