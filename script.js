let tl = gsap.timeline();

// Loader animations (same time start)
tl.from('.loader h1', {
  duration: 2,
  x: 800
}, "start")

.from('.loader h2', {
  duration: 2,
  x: -800
}, "start")

// Logo
.from('.logo span', {
  duration: 1,
  scale: 0,
  ease: "power2.out"
}, "-=0.5")

// Navbar items
.from('nav ul li', {
  duration: 1,
  y: -250,
  ease: "expo.out",
  stagger: 0.3
})

// Heading text
.from('.h1 h1', {
  duration: 1.2,
  y: 250,
  skewY: 20,
  stagger: 0.5
})

// Paragraph
.from('.content p', {
  duration: 0.8,
  y: -30,
  opacity: 0
})

// Button
.from('.content > a', {
  duration: 1,
  x: -window.innerWidth,
  opacity: 0,
  ease: "expo.out"
})

// Social icons
.from('.social ul li a', {
  duration: 1,
  y: 250,
  opacity: 0,
  stagger: 0.3,
  ease: "expo.out"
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

// Background reveal
.to('.one .bg', {
  duration: 1,
  height: "0%",
  ease: "expo.out"
})

.from('.one img', {
  duration: 1,
  scale: 1.5
}, "-=0.8")

.to('.two .bg2', {
  duration: 1,
  height: "0%",
  ease: "expo.out"
}, "-=1")

.from('.two img', {
  duration: 1,
  scale: 1.5
}, "-=0.8")

.to('.three .bg3', {
  duration: 1,
  height: "0%",
  ease: "expo.out"
}, "-=1")

.from('.three img', {
  duration: 1,
  scale: 1.5
}, "-=0.8");