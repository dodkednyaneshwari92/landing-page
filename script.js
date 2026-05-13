/* =========================
FILE: script.js
========================= */

// ================= MOBILE MENU =================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ================= TESTIMONIAL SLIDER =================

const testimonials = [
  {
    text: "Amazing quality and fast delivery. The styles are modern and premium.",
    name: "- Sarah Johnson"
  },
  {
    text: "UrbanWear has become my favorite clothing brand. Highly recommended!",
    name: "- Michael Lee"
  },
  {
    text: "Excellent customer service and the outfits fit perfectly.",
    name: "- Emily Davis"
  }
];

let index = 0;

const testimonialText = document.getElementById("testimonial-text");
const testimonialName = document.getElementById("testimonial-name");

function showTestimonial() {
  testimonialText.textContent = testimonials[index].text;
  testimonialName.textContent = testimonials[index].name;

  index++;

  if(index >= testimonials.length){
    index = 0;
  }
}

// Change testimonial every 3 seconds
setInterval(showTestimonial, 3000);

// ================= SCROLL TO TOP =================

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    scrollBtn.style.display = "block";
  }
  else{
    scrollBtn.style.display = "none";
  }

});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});