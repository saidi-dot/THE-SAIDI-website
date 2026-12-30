const $=id=>document.getElementById(id);
$('year').textContent=new Date().getFullYear();
const tabs=[...document.querySelectorAll('.tab')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.toggle('active',t===tab));
  $('loginForm').classList.toggle('hidden',tab.dataset.tab!=='login');
  $('registerForm').classList.toggle('hidden',tab.dataset.tab!=='register');
  $('authMessage').textContent='';
}));
function getUsers(){try{return JSON.parse(localStorage.getItem('saidi_demo_users')||'[]')}catch{return []}}
function showDashboard(user){
  $('authView').classList.add('hidden');$('dashboardView').classList.remove('hidden');$('logoutBtn').classList.remove('hidden');
  $('customerName').textContent=user.name.split(' ')[0];$('profileName').textContent=user.name;$('profileEmail').textContent=user.email;$('profilePhone').textContent=user.phone;
  $('requestName').value=user.name;
}
$('registerForm').addEventListener('submit',e=>{
  e.preventDefault();const user={name:$('regName').value.trim(),phone:$('regPhone').value.trim(),email:$('regEmail').value.trim().toLowerCase(),password:$('regPassword').value};
  const users=getUsers();if(users.some(u=>u.email===user.email)){$('authMessage').textContent='An account with this email already exists. Please log in.';return}
  users.push(user);localStorage.setItem('saidi_demo_users',JSON.stringify(users));showDashboard(user);
});
$('loginForm').addEventListener('submit',e=>{
  e.preventDefault();const email=$('loginEmail').value.trim().toLowerCase(),password=$('loginPassword').value;
  const user=getUsers().find(u=>u.email===email&&u.password===password);
  if(!user){$('authMessage').textContent='Account not found or password is incorrect. For this demo, register on this browser first.';return}showDashboard(user);
});
$('logoutBtn').addEventListener('click',()=>{ $('dashboardView').classList.add('hidden');$('authView').classList.remove('hidden');$('logoutBtn').classList.add('hidden'); });
document.querySelectorAll('.choose-service').forEach(btn=>btn.addEventListener('click',()=>{$('serviceSelect').value=btn.dataset.service;$('requestDetails').focus();$('requestForm').scrollIntoView({behavior:'smooth',block:'center'});}));
$('requestForm').addEventListener('submit',e=>{
  e.preventDefault();const text=`Hello THE SAIDI, I would like to request a service.%0AName: ${encodeURIComponent($('requestName').value)}%0AService: ${encodeURIComponent($('serviceSelect').value)}%0ADetails: ${encodeURIComponent($('requestDetails').value)}`;
  window.open(`https://wa.me/254746279916?text=${text}`,'_blank','noopener');
});
