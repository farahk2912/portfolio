
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  let isOpen = false;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    btn.innerHTML = isOpen
      ? '<i class="fa-solid fa-bars"></i>'
      : '<i class="fa-solid fa-xmark"></i>';
    isOpen = !isOpen;
  });
        const faders = document.querySelectorAll('.fade-in');
        const appearOptions = { threshold: 0.2 };

        const appearOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            });
        }, appearOptions);

        faders.forEach(fader => appearOnScroll.observe(fader));
  