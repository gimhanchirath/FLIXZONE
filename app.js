import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyD83S3HMXnHNlEvt06qX9VzBtCaMiukUxw",
  authDomain: "flixzone-a462a.firebaseapp.com",
  projectId: "flixzone-a462a",
  storageBucket: "flixzone-a462a.firebasestorage.app",
  messagingSenderId: "502528857427",
  appId: "1:502528857427:web:3e2ecdac6b00e5ed15fda6"
};
const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);

const demoTitles = [
 {id:'demo-1',title:'Dune: Part Two',year:2024,genre:'Sci-Fi',rating:'8.8',type:'MOVIE',poster:'https://images.unsplash.com/photo-1500530850855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=85',desc:'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'},
 {id:'demo-2',title:'The Dark Knight',year:2008,genre:'Action',rating:'9.0',type:'MOVIE',poster:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=500&q=85',desc:'Batman faces his greatest psychological and physical test as the Joker brings chaos to Gotham.'},
 {id:'demo-3',title:'Interstellar',year:2014,genre:'Sci-Fi',rating:'8.7',type:'MOVIE',poster:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=500&q=85',desc:'A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.'},
 {id:'demo-4',title:'The Fall',year:2025,genre:'Drama',rating:'8.1',type:'SERIES',poster:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=85',desc:'A quiet town is shaken when a long-buried secret begins to surface.'},
 {id:'demo-5',title:'No Time to Die',year:2021,genre:'Action',rating:'7.3',type:'MOVIE',poster:'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=85',desc:'James Bond has left active service, but a new mission pulls him back into a dangerous world.'},
 {id:'demo-6',title:'The Grand Escape',year:2026,genre:'Comedy',rating:'7.9',type:'MOVIE',poster:'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=85',desc:'An unlikely group of friends plans the getaway of a lifetime.'},
 {id:'demo-7',title:'Blue Planet',year:2025,genre:'Drama',rating:'8.5',type:'SERIES',poster:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=500&q=85',desc:'A breathtaking journey into the mysteries of our living planet.'},
 {id:'demo-8',title:'The Silent City',year:2026,genre:'Action',rating:'8.2',type:'MOVIE',poster:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=500&q=85',desc:'In a city that never speaks, one message changes everything.'},
 {id:'demo-9',title:'Beyond Earth',year:2025,genre:'Sci-Fi',rating:'8.4',type:'SERIES',poster:'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=85',desc:'The next generation ventures into the unknown.'},
 {id:'demo-10',title:'Midnight Run',year:2024,genre:'Action',rating:'7.8',type:'MOVIE',poster:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85',desc:'One night. One city. No second chances.'},
 {id:'demo-11',title:'After the Rain',year:2025,genre:'Drama',rating:'8.0',type:'SERIES',poster:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=85',desc:'A family rebuilds its future after an unexpected storm.'},
 {id:'demo-12',title:'Funny Business',year:2026,genre:'Comedy',rating:'7.6',type:'MOVIE',poster:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=85',desc:'A small startup discovers that success is the least funny part of the journey.'}
];
let titles = [...demoTitles];
const $ = s => document.querySelector(s);
const safe = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function card(t){return `<article class="poster-card" data-id="${safe(t.id)}"><div class="poster-image"><img loading="lazy" src="${safe(t.poster)}" alt="${safe(t.title)} poster"><span class="poster-rating">★ ${safe(t.rating)}</span><span class="poster-tag">${safe(t.type)}</span></div><div class="poster-title">${safe(t.title)}</div><div class="poster-sub">${safe(t.year)} · ${safe(t.genre)}</div></article>`}
function render(){ $('#trendingRow').innerHTML=titles.slice(0,6).map(card).join('');$('#popularRow').innerHTML=titles.slice(6,12).map(card).join('');$('#seriesRow').innerHTML=titles.filter(t=>t.type==='SERIES').map(card).join(''); }
render();
async function loadTitles(){
 try { const snap=await getDocs(query(collection(db,'movies'),orderBy('createdAt','desc'))); const cloud=snap.docs.map(d=>({id:d.id,...d.data()})); if(cloud.length){titles=cloud;render();} }
 catch(err){console.warn('Could not load Firestore movies:',err.code||err.message);}
}
loadTitles();
document.addEventListener('click',e=>{const c=e.target.closest('.poster-card');if(c)openDetail(c.dataset.id)});
function openDetail(id){const t=titles.find(x=>String(x.id)===String(id));if(!t)return;$('#detailTitle').textContent=t.title;$('#detailArt').style.backgroundImage=`url("${t.poster}")`;$('#detailMeta').innerHTML=`<span class="rating">★ ${safe(t.rating)}</span><span>${safe(t.year)}</span><span>${safe(t.genre)}</span><span>${safe(t.type)}</span>`;$('#detailDesc').textContent=t.desc||'';$('#saveTitle').dataset.id=id;$('#detailOverlay').classList.add('show')}
$('#detailClose').onclick=()=>$('#detailOverlay').classList.remove('show');$('#detailOverlay').onclick=e=>{if(e.target.id==='detailOverlay')$('#detailOverlay').classList.remove('show')};
$('#saveTitle').onclick=()=>{const id=String($('#saveTitle').dataset.id);let list=JSON.parse(localStorage.getItem('flixzone-list')||'[]');if(!list.includes(id)){list.push(id);localStorage.setItem('flixzone-list',JSON.stringify(list));toast('Added to your list')}else toast('Already in your list')};
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2100)}
$('#heroInfo').onclick=()=>openDetail(titles[8]?.id);$('#heroPlay').onclick=()=>toast('Demo preview — add a licensed video source to enable playback.');$('#detailPlay').onclick=()=>toast('Trailer playback will be connected in a later phase.');$('#learnMore').onclick=()=>toast('FLIXZONE — one account, every screen.');
$('#searchOpen').onclick=()=>{$('#searchOverlay').classList.add('show');$('#searchInput').focus()};$('#searchClose').onclick=()=>$('#searchOverlay').classList.remove('show');$('#searchOverlay').onclick=e=>{if(e.target.id==='searchOverlay')$('#searchOverlay').classList.remove('show')};
$('#searchInput').addEventListener('input',e=>{let q=e.target.value.toLowerCase().trim();let found=titles.filter(t=>t.title.toLowerCase().includes(q)||String(t.genre).toLowerCase().includes(q));$('#searchResults').innerHTML=q?found.map(t=>`<div class="search-item" data-id="${safe(t.id)}">${safe(t.title)}<span>${safe(t.year)} · ${safe(t.genre)}</span></div>`).join('')||'<p>No titles found.</p>':'<p>Try a title, genre or year.</p>'});
$('#searchResults').onclick=e=>{let item=e.target.closest('.search-item');if(item){$('#searchOverlay').classList.remove('show');openDetail(item.dataset.id)}};
$('#filters').onclick=e=>{let b=e.target.closest('button');if(!b)return;document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');let f=b.dataset.filter;$('#trendingRow').innerHTML=titles.filter(t=>f==='All'||t.genre===f).slice(0,6).map(card).join('')||'<p class="poster-sub">No titles in this category yet.</p>'};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#searchOverlay').classList.remove('show');$('#detailOverlay').classList.remove('show');$('#adminOverlay').classList.remove('show')}});

// Admin dashboard: Firebase Email/Password Authentication + Firestore CRUD.
const status = msg => { $('#adminStatus').textContent=msg; };
$('#adminOpen').onclick=()=>{$('#adminOverlay').classList.add('show');status('');};
$('#adminClose').onclick=()=>$('#adminOverlay').classList.remove('show');
$('#adminOverlay').onclick=e=>{if(e.target.id==='adminOverlay')$('#adminOverlay').classList.remove('show')};
$('#adminLogin').onclick=async()=>{const email=$('#adminEmail').value.trim(),password=$('#adminPassword').value;if(!email||!password){status('Email සහ Password ඇතුළත් කරන්න.');return;}status('Signing in...');try{await signInWithEmailAndPassword(auth,email,password);}catch(err){status(authMessage(err));}};
function authMessage(err){return ({'auth/invalid-credential':'Email හෝ Password වැරදියි.','auth/too-many-requests':'උත්සාහ කිරීම් වැඩියි. පසුව නැවත උත්සාහ කරන්න.','auth/network-request-failed':'Internet connection එක පරීක්ෂා කරන්න.','auth/unauthorized-domain':'Firebase Authentication හි Authorized domains පරීක්ෂා කරන්න.'})[err.code]||`Login error: ${err.code||err.message}`;}
onAuthStateChanged(auth,user=>{const logged=!!user;$('#adminLoginView').hidden=logged;$('#adminDashboard').hidden=!logged;if(logged){$('#adminSignedIn').textContent=`Signed in: ${user.email}`;status('Admin account signed in.');refreshAdminList();}else{$('#adminPassword').value='';}});
function resetMovieForm(){$('#movieForm').reset();$('#movieId').value='';$('#movieRating').value='0';$('#movieSave').textContent='Save title';}
$('#movieReset').onclick=resetMovieForm;
$('#movieForm').onsubmit=async e=>{e.preventDefault();const user=auth.currentUser;if(!user){status('Please sign in first.');return;}const data={title:$('#movieTitle').value.trim(),year:Number($('#movieYear').value),genre:$('#movieGenre').value.trim(),type:$('#movieType').value,rating:Number($('#movieRating').value||0),poster:$('#moviePoster').value.trim(),desc:$('#movieDesc').value.trim(),updatedAt:new Date().toISOString()};if(!data.title||!data.poster){status('Title සහ Poster URL අවශ්‍යයි.');return;}status('Saving...');try{const id=$('#movieId').value;if(id){await updateDoc(doc(db,'movies',id),data);}else{data.createdAt=new Date().toISOString();await addDoc(collection(db,'movies'),data);}resetMovieForm();await loadTitles();await refreshAdminList();status('Movie එක Firestore එකට Save වුණා.');}catch(err){status(`Save failed: ${err.code||err.message}. Firestore Rules පරීක්ෂා කරන්න.`);}};
async function refreshAdminList(){const root=$('#adminMovieList');root.innerHTML='<p>Loading...</p>';try{const snap=await getDocs(query(collection(db,'movies'),orderBy('createdAt','desc')));if(!snap.size){root.innerHTML='<p>තවම database එකේ movies නැහැ.</p>';return;}root.innerHTML=snap.docs.map(d=>{const x=d.data();return `<div class="admin-movie"><img src="${safe(x.poster)}" alt=""><div><strong>${safe(x.title)}</strong><small>${safe(x.year)} · ${safe(x.genre)} · ${safe(x.type)}</small></div><button data-edit="${d.id}">Edit</button><button class="delete" data-delete="${d.id}">Delete</button></div>`}).join('');}catch(err){root.innerHTML='<p>Movie list load වුණේ නැහැ. Firestore Rules පරීක්ෂා කරන්න.</p>';}}
$('#adminMovieList').onclick=async e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){try{const snap=await getDocs(collection(db,'movies'));const d=snap.docs.find(x=>x.id===edit);if(!d)return;const x=d.data();$('#movieId').value=d.id;$('#movieTitle').value=x.title||'';$('#movieYear').value=x.year||'';$('#movieGenre').value=x.genre||'';$('#movieType').value=x.type||'MOVIE';$('#movieRating').value=x.rating??0;$('#moviePoster').value=x.poster||'';$('#movieDesc').value=x.desc||'';$('#movieSave').textContent='Update title';status('Edit mode: details වෙනස් කර Update කරන්න.');window.scrollTo({top:0,behavior:'smooth'});}catch(err){status(`Could not load title: ${err.message}`)}}else if(del&&confirm('මෙම title එක delete කරන්නද?')){try{await deleteDoc(doc(db,'movies',del));await loadTitles();await refreshAdminList();status('Title එක delete කළා.');}catch(err){status(`Delete failed: ${err.code||err.message}`);}}};
$('#adminLogout').onclick=async()=>{await signOut(auth);status('Signed out.');};
