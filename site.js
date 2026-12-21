// Le fond et l'écran du téléphone suivent le texte que l'on lit.
const histoire = document.querySelector(".histoire");
const pas = [...histoire.querySelectorAll("article")];
const ecrans = [...histoire.querySelectorAll(".colle img")];

const suivre = new IntersectionObserver(
  (entrees) => {
    for (const entree of entrees) {
      if (!entree.isIntersecting) continue;
      histoire.dataset.fond = entree.target.dataset.fond;
      ecrans.forEach((ecran, i) => ecran.classList.toggle("vu", i === pas.indexOf(entree.target)));
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);
pas.forEach((article) => suivre.observe(article));
