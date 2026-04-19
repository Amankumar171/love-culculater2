const container = document.getElementById("container");
container.addEventListener("click", (e) => {
   const child = e.target;
   const body = document.querySelector("body");
   body.style.backgroundColor = child.id;
});
