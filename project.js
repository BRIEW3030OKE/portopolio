// Tangkap semua link navbar yang mengarah ke anchor
// const navLinks = document.querySelectorAll('nav .menu ul li a');

// navLinks.forEach(link => {
//     link.addEventListener('click', function(e) {
//         e.preventDefault(); // cegah default jump

//         const targetId = this.getAttribute('href').substring(1); // ambil id tanpa #
//         const targetSection = document.getElementById(targetId);

//         if (targetSection) {
//             // Scroll dengan animasi smooth ke posisi target
//             window.scrollTo({
//                 top: targetSection.offsetTop - 60, // offset 60px untuk navbar jika fixed (ubah sesuai kebutuhan)
//                 behavior: 'smooth'
//             });
//         }

//     });
// });

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const navLinks = document.querySelectorAll(".nav-link");

// Toggle menu di mobile
menuToggle.addEventListener("click", () => {
  menu.classList.toggle("show");
  menuToggle.classList.toggle("active");
});

// Tutup menu saat klik link dan highlight active
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Scroll smooth ke target
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: "smooth",
      });
    }

    // Highlight active link
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");

    // Tutup menu mobile jika terbuka
    if (menu.classList.contains("show")) {
      menu.classList.remove("show");
      menuToggle.classList.remove("active");
    }
  });
});

// Optional: Highlight menu saat scroll (scrollspy)
window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 70; // offset untuk navbar
  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});
