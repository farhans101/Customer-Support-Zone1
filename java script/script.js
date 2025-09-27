// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});



const cards = document.querySelectorAll(".ticket-card");
const taskContent = document.getElementById("taskContent");


cards.forEach(card => {
  card.addEventListener("click", function() {
    const title = card.getAttribute("data-title");
    const status = card.getAttribute("data-status");

  
    taskContent.innerHTML = `<strong>${title}</strong><br>Status: ${status}`;

   
    alert(`You clicked on:\n${title}\nStatus: ${status}`);
  });
});
