window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");
  const content = document.getElementById("content");

  preloader.style.display = "none";   // إخفاء شاشة التحميل
  content.style.display = "block";    // إظهار المحتوى
});




document.addEventListener('DOMContentLoaded', function() {
  var menuBtn = document.querySelector('.menu-toggle');
  var sideHeader = document.querySelector('.side-header');
  var closeBtn = document.querySelector('.close-side');

  menuBtn.onclick = function(e) {
    e.stopPropagation();
    sideHeader.classList.add('active');
  };
  closeBtn.onclick = function() {
    sideHeader.classList.remove('active');
  };
  // إغلاق القائمة عند الضغط خارجها
  document.addEventListener('click', function(e) {
    if (sideHeader.classList.contains('active') && !sideHeader.contains(e.target) && !menuBtn.contains(e.target)) {
      sideHeader.classList.remove('active');
    }
  });
});