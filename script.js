//Mobile Navbar Toggle 
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger?.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

//Project Filter 
function filterProjects(category) {
  let projects = document.querySelectorAll(".project-card");
  projects.forEach((project) => {
    if (category === "all" || project.classList.contains(category)) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });

  // update active button style
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

//Blog Filter (optional)
function filterBlog(category) {
  let blogs = document.querySelectorAll(".blog-card");
  blogs.forEach((blog) => {
    if (category === "all" || blog.classList.contains(category)) {
      blog.style.display = "flex";
    } else {
      blog.style.display = "none";
    }
  });
}

//Contact Form Validation 
document.querySelector(".contact-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = this.querySelector('input[type="text"]').value.trim();
  let email = this.querySelector('input[type="email"]').value.trim();
  let message = this.querySelector('textarea').value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields.");
    return;
  }
  
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Message sent successfully ✅");
  this.reset();
});

//Dark/Light Mode Toggle
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙";
toggleBtn.classList.add("dark-toggle");
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggleBtn.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
});
