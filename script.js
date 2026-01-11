new Typed("#typing", {
  strings: [
    "Computer Science Engineering Student",
    "Aspiring Software Developer",
    "Frontend & UI Enthusiast"
  ],
  typeSpeed:60,
  backSpeed:40,
  loop:true
});

function go(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}