const tl_img = gsap.timeline({
    ease: "power1.easeinOut",
})
.to(".men ,img-overlay", {
    duration: 1,
    opacity: 1
    
})
.to(".women ,img-overlay", {
    duration: 1,
    opacity: 1
}, "-=0.8")
.from(".img img",{
    duration: 1,
    scale: 1.5,
    opacity: 0,
    stagger: 0.2
}, "-=0.8") 
.from(".text h1", {
    opacity: 0,
    y: 50,
    duration: 1,
   
})
.from(".text h5", {
    opacity: 0,
    y: 50,
    duration: 1,
   
},"-=0.5")

.to(".content",{
    y:"10px"
})


const tl_header = gsap.timeline({
    ease: "power1.easeinOut",
})
.from("header", {
    duration: 1,
    y: -80,
    delay:1
})
.from("header .logo", {
    opacity: 0,
    y: -80,
    duration: 1
})
.from("header .menu ul li", {
    duration: 1,
    y:-80,
    stagger: 0.1
},"-=0.4")

.from(".banner .banner-content ",{
    y: "20px",
    duration: 1,
    x:"180px",
    scale : 1.5,
    opacity: 0,
    delay: 0.1,
    pin:true
})

const item = document.querySelectorAll(".common");
item.forEach((x) =>{
    const abc = x.querySelector("img");
    x.addEventListener("mouseenter",()=>{
        gsap.to(abc,{
            scale: 1.2,
            duration: 0.5,
            ease: "power1.easeinOut"
        })
    })
    x.addEventListener("mouseleave",()=>{
        gsap.to(abc,{
            scale: 1,
            duration: 0.5,
            ease: "power1.easeinOut"
        })
    })
})


gsap.registerPlugin(ScrollTrigger);

gsap.to(".banner img", {
  scale: 1.5,
  scrollTrigger: {
    trigger: ".banner",
    start: "top top",
    end: "+=500",
    scrub: true,
    pin: true
  }
});

gsap.timeline({
  scrollTrigger: {
    trigger: ".banner",
    start: "top top",
    end: "+=600",
    scrub: true,
    pin: true
  }
})
.to(".banner img", {
  scale: 1.5,
  duration: 1
})
.to(".banner img", {
  scale: 1,
  duration: 1
});