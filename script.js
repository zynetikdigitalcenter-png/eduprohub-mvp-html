
// basic app navigation + history
const screens = Array.from(document.querySelectorAll('.screen'));
let historyStack = ['home'];

// splash hide after 1.2s
setTimeout(()=>{ const s=document.getElementById('splash'); if(s) s.style.display='none'; }, 1200);

// wire up buttons
document.querySelectorAll('[data-target]').forEach(btn=>btn.addEventListener('click', e=>navigateTo(e.currentTarget.dataset.target)));
document.querySelectorAll('.qa').forEach(q=>q.addEventListener('click', e=>navigateTo(e.currentTarget.dataset.target)));
document.querySelectorAll('.back').forEach(b=>b.addEventListener('click', ()=>historyBack()));

// signup flow (store in localStorage for prototype)
const signupForm = document.getElementById('signupForm');
if(signupForm){
  signupForm.addEventListener('submit', function(e){
    e.preventDefault();
    const user = {
      firstName: document.getElementById('firstName').value.trim(),
      lastName: document.getElementById('lastName').value.trim(),
      email: document.getElementById('email').value.trim(),
      role: document.getElementById('role').value,
      password: document.getElementById('password').value,
      credits: 200
    };
    localStorage.setItem('edupro_user', JSON.stringify(user));
    populateTop(user);
    showToast('Compte créé ! Bienvenue ' + user.firstName);
    navigateTo('dashboard');
  });
}

// login
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pwd = document.getElementById('loginPassword').value;
    const raw = localStorage.getItem('edupro_user');
    if(!raw){ showToast('Aucun compte trouvé, inscris-toi.'); return; }
    const user = JSON.parse(raw);
    if(user.email === email && user.password === pwd){
      populateTop(user);
      showToast('Connecté : ' + user.firstName);
      navigateTo('dashboard');
    } else {
      showToast('Identifiants invalides (simulation)');
    }
  });
}

// populate top actions and dashboard info
function populateTop(user){
  const top = document.getElementById('topAction');
  top.innerHTML = '<button class="btn btn-outline" data-target="settings">⚙️</button>';
  document.getElementById('displayName').innerText = user.firstName + ' ' + user.lastName;
  document.getElementById('displayRole').innerText = (user.role==='student'?'Étudiant': user.role);
  document.getElementById('credits').innerText = user.credits;
}

// logout
const logoutBtn = document.getElementById('logoutBtn');
if(logoutBtn){
  logoutBtn.addEventListener('click', ()=>{
    localStorage.removeItem('edupro_user');
    showToast('Déconnecté');
    document.getElementById('topAction').innerHTML = '';
    navigateTo('home');
  });
}

// navigation helpers
function navigateTo(id){
  screens.forEach(s=>s.classList.remove('active'));
  const el = document.getElementById(id);
  if(el) el.classList.add('active');
  historyStack.push(id);
}
function historyBack(){
  if(historyStack.length>1) historyStack.pop();
  const prev = historyStack[historyStack.length-1];
  screens.forEach(s=>s.classList.remove('active'));
  const el = document.getElementById(prev);
  if(el) el.classList.add('active');
}

// Toast helper
function showToast(msg, t=2200){
  const el = document.getElementById('toast'); el.innerText = msg; el.style.display='block';
  setTimeout(()=>el.style.display='none', t);
}

// Credits buy simulation
const buyCreditsBtn = document.getElementById('buyCreditsBtn');
if(buyCreditsBtn){
  buyCreditsBtn.addEventListener('click', ()=>{
    const raw = localStorage.getItem('edupro_user'); if(!raw){ showToast('Connecte-toi pour acheter.'); return; }
    const user = JSON.parse(raw); user.credits = (user.credits||0) + 100; localStorage.setItem('edupro_user', JSON.stringify(user));
    document.getElementById('credits').innerText = user.credits; showToast('100 crédits ajoutés (simulation)');
  });
}

// Revision IA simulation (chat-like)
const sendQ = document.getElementById('sendQ');
if(sendQ){
  sendQ.addEventListener('click', ()=>{
    const input = document.getElementById('qinput'); const area = document.getElementById('chatArea');
    const txt = input.value.trim(); if(!txt){ showToast('Écris ta question'); return; }
    const userMsg = document.createElement('div'); userMsg.className='user-msg'; userMsg.innerHTML = '<div class="bubble user">'+escapeHtml(txt)+'</div>';
    area.appendChild(userMsg); area.scrollTop = area.scrollHeight;
    input.value='';
    const botTyping = document.createElement('div'); botTyping.className='bot-msg muted'; botTyping.innerText='Génération...'; area.appendChild(botTyping); area.scrollTop = area.scrollHeight;
    setTimeout(()=>{
      botTyping.remove();
      const ans = document.createElement('div'); ans.className='bot-msg'; ans.innerHTML = '<div class="bubble bot"><strong>Réponse (simulation)</strong><p>Explication simple pour : '+escapeHtml(txt)+'</p><ol><li>Concept</li><li>Méthode</li><li>Exemple</li></ol></div>';
      area.appendChild(ans); area.scrollTop = area.scrollHeight;
      const raw = localStorage.getItem('edupro_user'); if(raw){ const user=JSON.parse(raw); user.credits = Math.max(0,(user.credits||0)-50); localStorage.setItem('edupro_user', JSON.stringify(user)); document.getElementById('credits').innerText = user.credits; showToast('-50 crédits'); }
    }, 900 + Math.random()*800);
  });
}

// Marketplace simulation
document.querySelectorAll('.buy').forEach(b=>b.addEventListener('click', e=>{
  const p = e.target.closest('.product'); showToast('Action simulée: ' + p.querySelector('h3').innerText); document.getElementById('marketMsg').innerText = 'Commande simulée : ' + p.querySelector('h3').innerText;
}));

// CV generator simulation
const cvForm = document.getElementById('cvForm');
if(cvForm){
  cvForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('cvname').value||'Nom'; const filiere = document.getElementById('cvfiliere').value||''; const exp = document.getElementById('cvexp').value||'0'; const skills = document.getElementById('cvskills').value||'';
    const preview = document.getElementById('cvPreview'); preview.innerHTML = `<div><h3>${escapeHtml(name)}</h3><p>${escapeHtml(filiere)}</p><p>Expérience: ${escapeHtml(exp)} ans</p><p>Compétences: ${escapeHtml(skills)}</p></div>`;
    showToast('CV généré (simulation)');
  });
}

// util
function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
