const about = document.querySelector('#about');
const aboutButton = document.querySelector('#open-about');
const bio = about.querySelector('.bio');

aboutButton.addEventListener('click', () => {
  about.showModal();
  bio.scrollTop = 0;
});

// Keep the rest of the page inert until the exit animation finishes.
async function closeAbout() {
  if (about.classList.contains('closing')) return;
  about.classList.add('closing');
  await Promise.allSettled(about.getAnimations().map(animation => animation.finished));
  about.close();
  about.classList.remove('closing');
  aboutButton.focus({ preventScroll: true });
}

about.querySelector('.close').addEventListener('click', closeAbout);
about.addEventListener('cancel', event => {
  event.preventDefault();
  closeAbout();
});

// Ignore a drag that starts inside the panel and ends over the backdrop.
function isOutside(event) {
  const { left, right, top, bottom } = about.getBoundingClientRect();
  return event.clientX < left || event.clientX > right ||
         event.clientY < top || event.clientY > bottom;
}

let startedOutside = false;
about.addEventListener('pointerdown', event => {
  startedOutside = isOutside(event);
});
about.addEventListener('click', event => {
  if (startedOutside && isOutside(event)) closeAbout();
  startedOutside = false;
});
