const items = document.querySelectorAll(".faq-item");

//this is the implementation where we only have one question open at a time.
items.forEach((item) => {
 item.addEventListener("click", () => {
  const isActive = item.classList.contains("active");

  items.forEach((i) => i.classList.remove("active"));

  if(!isActive) {
   item.classList.add("active");
  }
 });
});

//This is the implementation where we can have the items open at thesame time.
 // items.forEach((item) => {
  // item.addEventListener("click", () => {
  // item.classList.toggle("active");
  // });
 // });