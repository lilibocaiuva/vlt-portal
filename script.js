
/* =========================
   🔐 LOGIN USERS
========================= */

const VALID_USERS = [

{
user:'admin',
pass:'1234'
},

{
user:'vlt',
pass:'vlt2025'
}

];

/* =========================
   🔑 LOGIN
========================= */

function doLogin(){

const username =
document.getElementById('username')
.value
.trim();

const password =
document.getElementById('password')
.value
.trim();

const error =
document.getElementById('error-msg');

const validUser =
VALID_USERS.find(
u =>
u.user === username &&
u.pass === password
);

if(validUser){

/* REMOVE ERROR */

error.classList.remove('show');

/* LOGIN OUT */

document.getElementById('login-page')
.style.display = 'none';

/* DASHBOARD IN */

document.getElementById('dashboard-page')
.style.display = 'flex';

/* USER DISPLAY */

document.getElementById('user-display')
.textContent = username;

/* ANIMATION */

document.getElementById('dashboard-page')
.style.opacity = '0';

setTimeout(() => {

document.getElementById('dashboard-page')
.style.transition = '.5s';

document.getElementById('dashboard-page')
.style.opacity = '1';

},50);

}else{

error.classList.add('show');

}

}

/* =========================
   🚪 LOGOUT
========================= */

function doLogout(){

document.getElementById('dashboard-page')
.style.display = 'none';

document.getElementById('login-page')
.style.display = 'flex';

/* CLEAR INPUTS */

document.getElementById('username')
.value = '';

document.getElementById('password')
.value = '';

}

/* =========================
   📊 POWER BI
========================= */

function loadPBI(){

const url =
document.getElementById('pbi-url')
.value
.trim();

if(url === '') return;

document.getElementById('pbi-iframe')
.src = url;

}

/* =========================
   🗺️ MAP IMAGE
========================= */

function loadMapImage(event){

const file =
event.target.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload = e => {

document.getElementById('map-img')
.src = e.target.result;

document.getElementById('map-img')
.style.display = 'block';

document.getElementById('map-placeholder')
.style.display = 'none';

};

reader.readAsDataURL(file);

}

/* =========================
   ⌨️ ENTER LOGIN
========================= */

document.addEventListener('keydown', e => {

if(e.key === 'Enter'){

const loginVisible =
document.getElementById('login-page')
.style.display !== 'none';

if(loginVisible){

doLogin();

}

}

});

/* =========================
   ✨ PAGE LOAD EFFECT
========================= */

window.onload = () => {

document.body.style.opacity = '0';

setTimeout(() => {

document.body.style.transition = '.5s';

document.body.style.opacity = '1';

},100);

};

