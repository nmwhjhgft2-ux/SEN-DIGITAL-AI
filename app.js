const panel = document.querySelector('#chat-panel');
const messages = document.querySelector('#chat-messages');
const form = document.querySelector('#chat-form');
const input = document.querySelector('#chat-input');
const search = document.querySelector('#service-search');
const cards = [...document.querySelectorAll('.service-card')];
let activeCategory = 'Tous';

function openChat(prefill = '') {
  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  document.querySelector('#chat-fab').setAttribute('aria-expanded', 'true');
  input.focus();
  if (prefill) sendMessage(prefill);
}
function closeChat() {
  panel.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  document.querySelector('#chat-fab').setAttribute('aria-expanded', 'false');
}
function addMessage(text, kind) {
  const node = document.createElement('div');
  node.className = `message message-${kind}`;
  node.textContent = text;
  messages.append(node);
  messages.scrollTop = messages.scrollHeight;
}
function responseFor(message) {
  const text = message.toLocaleLowerCase('fr');
  if (/bonjour|salut|hello|bonsoir/.test(text)) return 'Bonjour ! 😊 Dites-moi ce que vous cherchez et je vous orienterai vers les bonnes options.';
  if (/commerçant|commerce|inscri|rejoindre|prestataire|vendre/.test(text)) return 'Super, bienvenue ! Pour rejoindre SEN DIGITAL AI, préparez le nom de votre activité, votre catégorie, votre quartier et un moyen de contact. Cette démo ne transmet pas encore les inscriptions ; le formulaire professionnel sera connecté dans la prochaine version.';
  if (/livr|repas|manger|restaurant|commande/.test(text)) return 'Pour un repas ou une livraison, consultez nos prestataires dans « Restauration » ou « Services ». Vous pouvez aussi contacter directement La Table de Teranga ou Ndank Ndank Courses depuis leurs fiches.';
  if (/maison|plomb|élect|dépann|répar|travaux/.test(text)) return 'Pour la maison et les travaux, Keur Jamm Dépannage est présenté dans notre annuaire. Utilisez « Contacter » sur sa fiche pour préparer votre demande.';
  if (/coiff|beauté|tress|maquill|soin/.test(text)) return 'Pour la beauté et le bien-être, découvrez Studio Awa dans l’annuaire. Appuyez sur « Contacter » pour expliquer votre besoin.';
  if (/service|cherche|trouv|près|quartier/.test(text)) return 'Je peux vous aider à chercher ! Parcourez les catégories de l’annuaire, ou indiquez-moi le service et votre quartier (par exemple : « une coiffeuse à Médina »). Les fiches affichées sont des exemples de démonstration.';
  if (/aide|comment|fonction/.test(text)) return 'Écrivez ce dont vous avez besoin ou utilisez la recherche et les catégories. Je peux vous orienter dans l’annuaire. Pour le moment, je suis une démo locale : je ne contacte pas encore les professionnels à votre place.';
  return 'Merci pour votre message ! Je suis la version de démonstration de SENIA. Je peux vous aider à découvrir les commerces et services affichés ou vous expliquer comment rejoindre la plateforme. Qu’aimeriez-vous trouver ?';
}
function sendMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  document.querySelector('.quick-prompts')?.remove();
  addMessage(clean, 'user');
  input.value = '';
  window.setTimeout(() => addMessage(responseFor(clean), 'bot'), 380);
}
function filterCards() {
  const query = search.value.trim().toLocaleLowerCase('fr');
  let visible = 0;
  cards.forEach((card) => {
    const matchesCategory = activeCategory === 'Tous' || card.dataset.category === activeCategory;
    const matchesQuery = !query || `${card.dataset.search} ${card.innerText}`.toLocaleLowerCase('fr').includes(query);
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visible += 1;
  });
  document.querySelector('#empty-state').hidden = visible > 0;
}

document.querySelectorAll('[data-open-chat]').forEach((button) => button.addEventListener('click', () => openChat()));
document.querySelector('#close-chat').addEventListener('click', closeChat);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(input.value);
});
document.querySelectorAll('.quick-prompts button').forEach((button) => button.addEventListener('click', () => sendMessage(button.dataset.prompt)));
document.querySelectorAll('.contact-link').forEach((button) => button.addEventListener('click', () => openChat(`Je souhaite contacter ${button.dataset.business}.`)));
document.querySelectorAll('.category-chip').forEach((button) => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  document.querySelectorAll('.category-chip').forEach((chip) => chip.classList.toggle('is-active', chip === button));
  filterCards();
}));
search.addEventListener('input', filterCards);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeChat();
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch((error) => console.error('Échec de l’enregistrement du mode hors ligne :', error)));
