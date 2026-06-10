const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(section => observer.observe(section));


// Dezente blaue Partikel im Hintergrund
const particleWrap = document.getElementById('particles');
if (particleWrap) {
  for (let i = 0; i < 38; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.left = Math.random() * 100 + 'vw';
    spark.style.animationDuration = (8 + Math.random() * 10).toFixed(2) + 's';
    spark.style.animationDelay = (-Math.random() * 14).toFixed(2) + 's';
    spark.style.opacity = (0.25 + Math.random() * 0.55).toFixed(2);
    particleWrap.appendChild(spark);
  }
}
