// ======================================
// MY DIGITAL GARDEN
// Script by Silviana Maristha
// ======================================


// ==============================
// Navbar Blur Effect
// ==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(255,255,255,.88)";
        navbar.style.boxShadow = "0 12px 35px rgba(0,0,0,.08)";
        navbar.style.padding = "15px 35px";

    } else {

        navbar.style.background = "rgba(255,255,255,.70)";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "18px 35px";

    }

});


// ==============================
// Reveal Animation
// ==============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.18
});

document.querySelectorAll(
".hero,.opening,.story,.memory-wall,.projects,.toolbox,.learning,.contact"
).forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});


// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ==============================
// Active Navbar
// ==============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-180;

        const height=section.offsetHeight;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// ==============================
// Scroll To Top
// ==============================

const topBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>600){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ==============================
// Polaroid Tilt Effect
// ==============================

document.querySelectorAll(".polaroid").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/18;

        const rotateX=-(y-rect.height/2)/18;

        card.style.transform=

        `perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="rotate(-5deg)";

    });

});


// ==============================
// Floating Stickers
// ==============================

document.querySelectorAll(".sticker").forEach(sticker=>{

    sticker.addEventListener("mouseenter",()=>{

        sticker.style.transform="scale(1.2) rotate(12deg)";

    });

    sticker.addEventListener("mouseleave",()=>{

        sticker.style.transform="";

    });

});


// ==============================
// Hero Fade
// ==============================

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    hero.style.opacity=1-window.scrollY/700;

});


// ==============================
// Typing Cursor
// ==============================

const typing=document.querySelector(".typing");

setInterval(()=>{

    typing.classList.toggle("blink");

},500);