const tl_loader =gsap.timeline();

tl_loader.from('.loader h1',{
    duration: 1,
    x: 800
},)

tl_loader.from('.loader h2',{
    duration :1,
    x: -800
},)

tl_loader.from('.logo h1',{
    duration: 1,
    y: -100
},)

tl_loader.from('.menu ul li',{
    duration: 1,
    y:-100,
    ease: "expo.inOut",
    stagger:0.3
})



// let tl = gsap.timeline();

tl_loader.from('.h1 h1',{
    duration: 1.2,
    y:250,
    skewY:20,
    stagger:0.5,
    opacity: 0
})
tl_loader.from('.content p',{
    duration: 0.8,
    y: 30,
    opacity: 0
})

.from('.content > a', {
  duration: 1,
  x: -100,
  opacity: 0,
  ease: "expo.Out"
})

// Images
.from('.one', {
  duration: 1,
  x: window.innerWidth
})

.from('.two', {
  duration: 1,
  y: -100,
  opacity: 0
})

.from('.three', {
  duration: 1,
  y: 100,
  opacity: 0
})

.from('.one img',{
    duration: 1,
    scale:1.5,

},"-=0.8")
.from('.three img',{
    duration: 1,
    scale:1.5,

},"-=0.8")
.from('.two img',{
    duration: 1,
    scale:1.5,

},"-=0.8")