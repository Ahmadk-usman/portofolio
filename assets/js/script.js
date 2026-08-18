// // Toggle Menu Mobile
// function toggleMenu() {
//   const nav = document.getElementById("navLinks");
//   nav.classList.toggle("active");
// }

// // Menutup menu mobile saat link diklik (untuk UX yang lebih baik)
// document.querySelectorAll(".nav-item").forEach((item) => {
//   item.addEventListener("click", () => {
//     const nav = document.getElementById("navLinks");
//     if (nav.classList.contains("active")) {
//       nav.classList.remove("active");
//     }
//   });
// });

// // Intersection Observer untuk animasi fade-in saat scroll
// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add("visible");
//       }
//     });
//   },
//   {
//     threshold: 0.1,
//   },
// );

// // Targetkan semua elemen dengan class 'fade-in'
// document.querySelectorAll(".fade-in").forEach((el) => {
//   observer.observe(el);
// });
// Toggle Menu Mobile dengan animasi halus
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

// Menutup menu saat link diklik
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    const nav = document.getElementById("navLinks");
    if (nav.classList.contains("active")) {
      // Beri jeda sedikit agar user melihat link diklik sebelum menu tertutup
      setTimeout(() => {
        nav.classList.remove("active");
      }, 150);
    }
  });
});

// Intersection Observer untuk animasi fade-in saat scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});
