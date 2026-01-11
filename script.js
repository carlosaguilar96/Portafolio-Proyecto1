const scroller = scrollama();

const steps = document.querySelectorAll(".step");
const timelineItems = document.querySelectorAll(".timeline li");

// Animación de conteo
function animateCount(el) {
  const target = +el.dataset.value;
  let current = 0;
  const duration = 1200;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    current = Math.floor(progress * target);
    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

scroller
  .setup({
    step: ".step",
    offset: 0.5
  })
  .onStepEnter(response => {
  timelineItems.forEach(item => item.classList.remove("active"));
  timelineItems[response.index].classList.add("active");

  steps.forEach(step => step.classList.remove("is-active"));
  response.element.classList.add("is-active");

  const countEl = response.element.querySelector(".count");
  if (countEl && !countEl.classList.contains("animated")) {
    animateCount(countEl);
    countEl.classList.add("animated");
  }
});

window.addEventListener("resize", scroller.resize);
