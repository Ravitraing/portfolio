document.addEventListener("DOMContentLoaded", function() {

  // Typing animation
  const text = "Ravindar Singh";
  let i = 0;
  function typing() {
    if(i < text.length){
      document.querySelector(".typing").innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 100);
    }
  }
  typing();

  // Counter animation
  const counters = document.querySelectorAll('.count');
  counters.forEach(counter => {
    counter.innerText = '0';
    const update = () => {
      const target = +counter.getAttribute('data-target');
      const c = +counter.innerText;
      const inc = target / 50;
      if(c < target){
        counter.innerText = Math.ceil(c + inc);
        setTimeout(update, 40);
      } else {
        counter.innerText = target;
      }
    }
    update();
  });

  // Scroll reveal animation
  window.addEventListener('scroll', () => {
    document.querySelectorAll('.reveal').forEach(el => {
      const top = el.getBoundingClientRect().top;
      if(top < window.innerHeight - 100){ el.classList.add('active'); }
    });
  });

  // Skills animation
  const skills = document.querySelectorAll('.skill-progress');
  skills.forEach(skill => {
    skill.style.width = skill.getAttribute('data-progress');
  });

  // Lottie Animation
  lottie.loadAnimation({
    container: document.getElementById('lottie'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'https://assets4.lottiefiles.com/packages/lf20_iwmd6pyr.json'
  });

});