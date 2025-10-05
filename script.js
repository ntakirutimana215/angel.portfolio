// 🌐 Mobile Navbar Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger?.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// 💡 Project Filter
function filterProjects(category) {
  let projects = document.querySelectorAll(".project-card");
  projects.forEach((project) => {
    if (category === "all" || project.classList.contains(category)) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });

  // Update active button style
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}


// 📰 Blog Filter (optional)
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


// 📬 Contact Form (Using Formspree)
document.querySelector(".contact-form")?.addEventListener("submit", async function(e) {
  e.preventDefault();

  let name = this.querySelector('input[type="text"]').value.trim();
  let email = this.querySelector('input[type="email"]').value.trim();
  let message = this.querySelector('textarea').value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill out all fields.");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("⚠️ Please enter a valid email address.");
    return;
  }

  // ✅ Send using Formspree
  try {
    const response = await fetch("https://formspree.io/f/manpbqwz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    if (response.ok) {
      alert("✅ Message sent successfully!");
      this.reset();
    } else {
      alert("❌ Failed to send message. Please try again.");
    }
  } catch (error) {
    alert("⚠️ Network error, please try again later.");
    console.error(error);
  }
});


// 🌙 Dark/Light Mode Toggle
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙";
toggleBtn.classList.add("dark-toggle");
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggleBtn.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
});


// 📄 CV Download Check + Popup Notification
document.addEventListener("DOMContentLoaded", () => {
  const downloadBtn = document.querySelector(".btn.download-cv");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      const fileUrl = downloadBtn.getAttribute("href");

      try {
        const response = await fetch(fileUrl);
        if (response.ok) {
          // ✅ File found → trigger download
          const link = document.createElement("a");
          link.href = fileUrl;
          link.download = "Angel_Ntakirutimana_CV.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showPopup("✅ CV downloaded successfully!", "success");
        } else {
          showPopup("⚠️ CV file not found. Please check the assets folder.", "warning");
        }
      } catch (error) {
        showPopup("❌ Unable to download CV. Please try again later.", "error");
        console.error(error);
      }
    });
  }
});


// ✨ Popup Notification Function
function showPopup(message, type = "info") {
  const popup = document.createElement("div");
  popup.className = `popup ${type}`;
  popup.innerText = message;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("visible"), 100);

  setTimeout(() => {
    popup.classList.remove("visible");
    setTimeout(() => popup.remove(), 400);
  }, 3500);
}
