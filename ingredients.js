// Modal de ingredientes — se abre al hacer click en el botón "i" de cada producto
function openIngModal(title, text, allergens){
  document.getElementById('ing-title').textContent = title;
  document.getElementById('ing-text').textContent = text;
  const al = document.getElementById('ing-allergens');
  if(al){ al.textContent = allergens || ''; al.style.display = allergens ? 'block' : 'none'; }
  document.getElementById('ing-overlay').classList.add('open');
  document.getElementById('ing-modal').classList.add('open');
}
function closeIngModal(){
  document.getElementById('ing-overlay').classList.remove('open');
  document.getElementById('ing-modal').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.info-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      openIngModal(btn.dataset.ingTitle, btn.dataset.ingText, btn.dataset.ingAllergens);
    });
  });
  document.getElementById('ing-overlay').addEventListener('click', closeIngModal);
  document.getElementById('ing-close').addEventListener('click', closeIngModal);
});
