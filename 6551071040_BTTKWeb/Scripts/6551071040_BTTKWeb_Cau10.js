document.addEventListener('DOMContentLoaded', function () {
  const menuLinks = document.querySelectorAll('.menu a');

  menuLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault(); 
      menuLinks.forEach(l => l.classList.remove('selected'));
      this.classList.add('selected');
    });
  });
});
