function toggleMenu(){
  const navLinks = document.querySelector("nav ul");
  navLinks.classList.toggle("active");
}

/* Close menu when clicking a link (mobile UX improvement) */
document.querySelectorAll("nav ul li a").forEach(link=>{
  link.addEventListener("click",()=>{
    document.querySelector("nav ul").classList.remove("active");
  });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior:"smooth"
    });
  });
});