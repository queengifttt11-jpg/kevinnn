/* ==========================================
   ELEMENT
========================================== */

const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");

const envelope = document.getElementById("envelope");

const restartBtn = document.getElementById("restartBtn");

const bgm = document.getElementById("bgm");

const hugBtn = document.getElementById("hugBtn");

const meterFill = document.getElementById("meterFill");

const meterValue = document.getElementById("meterValue");

const photoSlider = document.getElementById("photoSlider");

const photoDots = document.querySelectorAll(".photo-dot");


let currentPage = 1;


/* ==========================================
   SHOW PAGE
========================================== */

function showPage(id){

    pages.forEach(page => {

        page.classList.remove("active");

    });


    const targetPage = document.getElementById(id);

    if(targetPage){

        targetPage.classList.add("active");

    }

}


/* ==========================================
   MUSIC
========================================== */

document.body.addEventListener("click", () => {

    bgm.play().catch(() => {});

}, {once:true});


/* ==========================================
   PAGE 1 -> PAGE 2
========================================== */

startBtn.addEventListener("click", () => {

    showPage("page2");

});


/* ==========================================
   ENVELOPE
========================================== */

envelope.addEventListener("click", () => {

    envelope.classList.add("open");


    if(meterFill){

        meterFill.style.width = "25%";

    }


    if(meterValue){

        meterValue.textContent = "25%";

    }


    setTimeout(() => {

        currentPage = 3;

        showPage("page3");

    },1200);

});


/* ==========================================
   NEXT BUTTON
========================================== */

const nextBtns = document.querySelectorAll(".next");


nextBtns.forEach(btn => {

    btn.addEventListener("click", () => {


        /* PAGE 3 -> PAGE 4 */

        if(currentPage === 3){

            currentPage = 4;

            showPage("page4");

        }


        /* PAGE 4 -> PAGE 5 */

        else if(currentPage === 4){

            currentPage = 5;

            showPage("page5");

        }


        /* PAGE 5 -> PHOTO PAGE */

        else if(currentPage === 5){

            currentPage = 6;

            showPage("page6");

        }


        /* PHOTO PAGE -> ENDING */

        else if(currentPage === 6){

            currentPage = 7;

            showPage("page7");

            heartRain();

        }

    });

});


/* ==========================================
   RESTART
========================================== */

restartBtn.addEventListener("click", () => {

    currentPage = 1;


    envelope.classList.remove("open");


    if(meterFill){

        meterFill.style.width = "0%";

    }


    if(meterValue){

        meterValue.textContent = "0%";

    }


    /* KEMBALIKAN FOTO KE FOTO PERTAMA */

    if(photoSlider){

        photoSlider.scrollTo({

            left:0,

            behavior:"instant"

        });

    }


    updatePhotoDots(0);


    showPage("page1");

});


/* ==========================================
   HEART RAIN
========================================== */

function heartRain(){

    for(let i = 0; i < 80; i++){

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}


/* ==========================================
   CREATE HEART
========================================== */

function createHeart(){

    const heart = document.createElement("div");


    heart.className = "heart";


    heart.innerHTML = "💗";


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (18 + Math.random() * 22) + "px";


    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";


    document.body.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    },9000);

}


/* ==========================================
   FLOAT HEARTS
========================================== */

setInterval(() => {

    createHeart();

},1200);


/* ==========================================
   HUG BUTTON
========================================== */

hugBtn.addEventListener("click", () => {

    for(let i = 0; i < 30; i++){

        setTimeout(createHeart, i * 60);

    }


    alert(
        "Makasih ya sayang...Aku bakal berusaha jadi lebih baik🤍"
    );

});


/* ==========================================
   PHOTO SLIDER
========================================== */

if(photoSlider){

    photoSlider.addEventListener("scroll", () => {

        const cards =
            photoSlider.querySelectorAll(".photo-card");


        if(!cards.length){

            return;

        }


        const scrollLeft =
            photoSlider.scrollLeft;


        const cardWidth =
            cards[0].offsetWidth +
            12;


        let index =
            Math.round(scrollLeft / cardWidth);


        if(index < 0){

            index = 0;

        }


        if(index >= photoDots.length){

            index = photoDots.length - 1;

        }


        updatePhotoDots(index);

    });

}


/* ==========================================
   UPDATE PHOTO DOT
========================================== */

function updatePhotoDots(index){

    photoDots.forEach((dot, i) => {

        if(i === index){

            dot.classList.add("active");

        }else{

            dot.classList.remove("active");

        }

    });

}


/* ==========================================
   DOT CLICK
========================================== */

photoDots.forEach((dot,index) => {

    dot.addEventListener("click", () => {

        if(!photoSlider){

            return;

        }


        const cards =
            photoSlider.querySelectorAll(".photo-card");


        if(!cards[index]){

            return;

        }


        photoSlider.scrollTo({

            left:
                cards[index].offsetLeft,

            behavior:"smooth"

        });


        updatePhotoDots(index);

    });

});


/* ==========================================
   INITIAL PHOTO DOT
========================================== */

updatePhotoDots(0);