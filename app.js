let liEl = document.getElementsByTagName("li");
// let children = liEl.children;

Array.from(liEl).forEach((li) => {
  li.children[0].addEventListener("click", () => {
    li.children[1].classList.toggle("hidden");
  });
});
