const slides = document.querySelectorAll<HTMLElement>('#slider .slide');
if (slides.length) {
  let i = 0;
  slides[0].classList.add('on');
  setInterval(() => {
    slides[i].classList.remove('on');
    i = (i + 1) % slides.length;
    slides[i].classList.add('on');
  }, 4000);
}
