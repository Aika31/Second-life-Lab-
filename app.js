const KEY = "secondLifeLab_v2";
const seed = {
  name:"Eco Explorer", avatar:"🌱", points:0, completed:[], badges:[], ideas:[], posts:[], likes:[], experimentSaved:false,
  actions:0
};
let state = loadState();
function loadState(){try{return {...seed,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return {...seed}}}
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));renderAll()}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const missions=[
 {id:"detective",icon:"🔎",title:"Become a Waste Detective",desc:"Find three everyday items that could be reused, repaired or recycled. Write down what you would do with them.",points:20,tag:"OBSERVE"},
 {id:"bottle",icon:"💧",title:"Refill, don't rebuy",desc:"Use a reusable bottle today, or plan how you can make one part of your routine easier.",points:20,tag:"DAILY HABIT"},
 {id:"switch",icon:"💡",title:"Switch off and save",desc:"Check one room for lights or devices that can be switched off when not in use.",points:20,tag:"ENERGY"},
 {id:"share",icon:"📣",title:"Spread one useful tip",desc:"Share one practical waste-reduction idea with a friend or family member.",points:20,tag:"INSPIRE"},
 {id:"repair",icon:"🧵",title:"Repair or repurpose",desc:"Find one item that could be repaired, reused or creatively repurposed instead of thrown away.",points:25,tag:"CREATIVITY"},
 {id:"food",icon:"🥕",title:"Plan against food waste",desc:"Think of one realistic way to store, plan or use food so less goes to waste.",points:25,tag:"FOOD SMART"}
];
const badgeDefs=[
 {id:"first",icon:"🌱",name:"First Steps",desc:"Complete your first mission.",test:s=>s.completed.length>=1},
 {id:"five",icon:"🎯",name:"Mission Mover",desc:"Complete five missions.",test:s=>s.completed.length>=5},
 {id:"idea",icon:"💡",name:"Bright Idea",desc:"Share your first innovation.",test:s=>s.ideas.length>=1},
 {id:"quiz",icon:"🧠",name:"Eco Thinker",desc:"Play an arcade game.",test:s=>s.completed.includes("played-game")},
 {id:"lab",icon:"🧪",name:"Curious Creator",desc:"Save an experiment.",test:s=>s.experimentSaved},
 {id:"community",icon:"🌍",name:"Community Voice",desc:"Share a wall post.",test:s=>s.posts.length>=1}
];
function addPoints(n,msg){state.points+=n;state.actions++;saveState();toast(`✨ +${n} points! ${msg||"Nice work!"}`);checkBadges()}
function toast(msg){const el=document.createElement("div");el.className="toast";el.textContent=msg;document.getElementById("toastRegion").append(el);setTimeout(()=>el.remove(),3300)}
function confetti(){const chars=["✦","✧","🌿","✨","🍃","⭐"];for(let i=0;i<24;i++){const e=document.createElement("span");e.textContent=chars[i%chars.length];e.style.cssText=`position:fixed;z-index:60;left:${Math.random()*100}vw;top:-30px;font-size:${14+Math.random()*17}px;pointer-events:none;animation:fall ${1.6+Math.random()*1.5}s linear forwards`;document.body.append(e);setTimeout(()=>e.remove(),3400)}}
function checkBadges(){badgeDefs.forEach(b=>{if(!state.badges.includes(b.id)&&b.test(state)){state.badges.push(b.id);saveState();showBadge(b)}})}
function showBadge(b){document.getElementById("modalIcon").textContent=b.icon;document.getElementById("modalTitle").textContent=b.name;document.getElementById("modalText").textContent=b.desc;document.getElementById("modalReward").textContent="Achievement unlocked!";document.getElementById("modalBackdrop").hidden=false;confetti()}
function closeModal(){document.getElementById("modalBackdrop").hidden=true}
function level(){const n=Math.floor(state.points/150);const names=["Seedling","Eco Explorer","Green Innovator","Earth Guardian","Planet Champion"];return {n:n+1,name:names[Math.min(n,names.length-1)],next:(n+1)*150}}
function renderAll(){
 document.getElementById("headerPoints").textContent=state.points;
 document.getElementById("homePoints").textContent=state.points;
 document.getElementById("homeMissions").textContent=state.completed.filter(x=>missions.some(m=>m.id===x)).length;
 document.getElementById("homeBadges").textContent=state.badges.length;
 document.getElementById("homeIdeas").textContent=state.ideas.length;
 const lv=level();document.getElementById("levelChip").textContent=`🌱 ${lv.name} · Level ${lv.n}`;
 document.getElementById("welcomeTitle").innerHTML=`Hey, ${safe(state.name)}!<br><em>Ready to grow?</em>`;
 document.getElementById("welcomeSub").textContent="Your next small action could spark a big second chance.";
 document.getElementById("profileButton").textContent=state.avatar;
 const goal=Math.min(1000,state.actions+42);document.getElementById("goalBar").style.width=(goal/1000*100)+"%";document.getElementById("goalText").textContent=`${goal.toLocaleString()} / 1,000 actions (includes sample community activity)`;
 renderMissions();renderIdeas();renderLeaderboard();renderCommunity();renderPassport();
}
function renderMissions(){document.getElementById("missionGrid").innerHTML=missions.map(m=>{const done=state.completed.includes(m.id);return `<article class="mission-card ${done?"completed":""}"><span class="mission-emoji">${m.icon}</span><div><small>${m.tag} · +${m.points} PTS</small><h3>${m.title}</h3><p>${m.desc}</p><div class="mission-meta"><button class="${done?"secondary-button":"primary-button"}" data-mission="${m.id}" ${done?"disabled":""}>${done?"✓ Completed":"Complete mission"}</button></div></div></article>`}).join("")}
function renderIdeas(){const box=document.getElementById("ideaList");if(!state.ideas.length){box.innerHTML='<div class="panel"><b>✨ Your gallery starts here</b><p class="fine-print">Your first idea could inspire someone else. Share it using the form.</p></div>';return}box.innerHTML=state.ideas.slice().reverse().map((i,idx)=>`<article class="idea-card"><span class="idea-tag">💡 ${safe(i.material).toUpperCase()}</span><h3>${safe(i.title)}</h3><p>${safe(i.desc)}</p><div class="idea-foot"><span>By ${safe(state.name)}</span><button class="idea-like" data-idea-like="${state.ideas.length-1-idx}">♡ ${i.likes||0} appreciate</button></div></article>`).join("")}
function renderLeaderboard(){const rows=[{name:"MossyMinds",avatar:"🐢",points:480,sample:true},{name:"SunnySide",avatar:"🌻",points:365,sample:true},{name:"BluePlanet",avatar:"🐬",points:290,sample:true},{name:state.name,avatar:state.avatar,points:state.points,you:true},{name:"BeeKind",avatar:"🐝",points:110,sample:true}].sort((a,b)=>b.points-a.points);document.getElementById("leaderboardList").innerHTML=rows.map((r,i)=>`<div class="leader-row ${r.you?"you":""}"><span class="rank">${i+1}</span><span class="player-avatar">${r.avatar}</span><span class="player-info"><b>${safe(r.name)} ${r.you?"(you)":""}</b><small>${r.you?level().name:r.sample?"Sample community member":"Eco explorer"}</small></span><span class="player-score">${r.points} pts</span></div>`).join("")}
function renderCommunity(){const seedPosts=[{name:"GreenTeam",avatar:"🐝",text:"Our class tried a reusable stationery swap. A few things found a new home instead of sitting unused! ✏️",likes:12},{name:"OceanMind",avatar:"🐬",text:"Tiny reminder: before throwing something away, ask if it can be repaired, shared or reused. 🌊",likes:8}];const all=[...seedPosts,...state.posts.map(p=>({...p,name:state.name,avatar:state.avatar,own:true}))].reverse();document.getElementById("communityFeed").innerHTML=all.map((p,i)=>`<article class="feed-card"><div class="feed-head"><span class="player-avatar">${p.avatar}</span><span><b>${safe(p.name)}</b><small>${p.own?"Just now":"Community inspiration"}</small></span></div><p>${safe(p.text)}</p><div class="feed-actions"><button data-react="${i}">💚 Appreciate (${p.likes||0})</button><button data-copy="${i}">↗ Inspired</button></div></article>`).join("")}
function renderPassport(){document.getElementById("passportGrid").innerHTML=badgeDefs.map(b=>{const ok=state.badges.includes(b.id);return `<article class="passport-stamp ${ok?"unlocked":""}"><div class="stamp-icon">${b.icon}</div><b>${b.name}</b><small>${ok?"STAMP COLLECTED":b.desc}</small></article>`}).join("")}
function go(view){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"});if(view==="arcade")renderGame("sort")}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
document.getElementById("missionGrid").addEventListener("click",e=>{const b=e.target.closest("[data-mission]");if(!b)return;const id=b.dataset.mission;if(state.completed.includes(id))return;state.completed.push(id);addPoints(missions.find(m=>m.id===id).points,"Mission complete!");renderAll()});
const profileDrawer = document.getElementById("profileDrawer");

document.getElementById("profileButton").addEventListener("click", () => {

  document.getElementById("usernameInput").value = state.name;

  document.getElementById("avatarSelect").value = state.avatar;

  profileDrawer.hidden = false;

  profileDrawer.style.display = "grid";

});

document.getElementById("drawerClose").addEventListener("click", () => {

  profileDrawer.hidden = true;

  profileDrawer.style.display = "none";

});

document.getElementById("saveProfile").addEventListener("click", () => {

  const n = document.getElementById("usernameInput").value.trim();

  if (!n) {

    toast("Choose a display name first.");

    return;

  }

  state.name = n.slice(0, 20);

  state.avatar = document.getElementById("avatarSelect").value;

  saveState();

  profileDrawer.hidden = true;

  profileDrawer.style.display = "none";

  toast("Profile updated! 🌟");

});
document.getElementById("resetButton").addEventListener("click",()=>{if(confirm("Reset this browser's Second Life Lab demo progress?")){state={...seed};saveState();toast("Demo reset. Fresh start! 🌱")}});
document.getElementById("modalClose").addEventListener("click",closeModal);document.getElementById("modalOkay").addEventListener("click",closeModal);document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.getElementById("ideaForm").addEventListener("submit",e=>{e.preventDefault();const title=document.getElementById("ideaTitle").value.trim(),material=document.getElementById("ideaMaterial").value,desc=document.getElementById("ideaDesc").value.trim();if(!title||!material||!desc)return;state.ideas.push({title,material,desc,likes:0});e.target.reset();addPoints(50,"Innovation submitted!");renderAll()});
document.getElementById("ideaList").addEventListener("click",e=>{const b=e.target.closest("[data-idea-like]");if(!b)return;const i=state.ideas[Number(b.dataset.ideaLike)];i.likes=(i.likes||0)+1;saveState();toast("A little appreciation goes a long way 💚")});
document.getElementById("postForm").addEventListener("submit",e=>{e.preventDefault();const t=document.getElementById("postText").value.trim();if(!t)return;state.posts.push({text:t,likes:0});document.getElementById("postText").value="";addPoints(10,"Thanks for sharing with the community!");renderAll()});
document.getElementById("communityFeed").addEventListener("click",e=>{const r=e.target.closest("[data-react]");if(r){toast("Thanks for spreading positivity! 💚");return}const c=e.target.closest("[data-copy]");if(c)toast("Keep that inspiration going! ✨")});
const ranges=["students","days","items"];function calcImpact(){const s=+document.getElementById("studentsRange").value,d=+document.getElementById("daysRange").value,i=+document.getElementById("itemsRange").value;document.getElementById("studentsValue").textContent=s;document.getElementById("daysValue").textContent=d;document.getElementById("itemsValue").textContent=i;document.getElementById("impactTotal").textContent=(s*d*i).toLocaleString()}ranges.forEach(x=>document.getElementById(x+"Range").addEventListener("input",calcImpact));document.getElementById("saveExperiment").addEventListener("click",()=>{if(state.experimentSaved){toast("Experiment already saved in this demo.");return}state.experimentSaved=true;addPoints(10,"Experiment saved!");renderAll()});
const chatReplies=[
 [/cardboard|box|carton/i,"Cardboard has loads of second-life potential! 📦 You could prototype a desk organiser, drawer dividers, a seedling tray or a board-game base. Keep it dry and sturdy, avoid food-contaminated pieces, and test a small version first. What would be most useful in your space?"],
 [/plastic|bottle/i,"A clean bottle might become a self-watering planter prototype, a scoop for dry materials or a mini storage container. ♻️ Check the plastic type and local collection rules before recycling; don't use it for food or drink again if it wasn't designed for repeated use."],
 [/school|class|classroom/i,"A school-wide idea could start small: a stationery swap shelf, a reusable bottle reminder, a paper reuse tray or a class waste audit. 🏫 Pick one measurable action, try it for a week, and record what changes."],
 [/food|compost/i,"Try planning portions, storing food correctly, using leftovers safely and learning whether your area has a food-scrap collection option. 🥕 Composting can be useful where facilities and guidance exist."],
 [/challenge|mission/i,"Surprise mission! 🎯 Find one item at home that is still useful but currently unused. Think of a new purpose, a repair or someone who could use it. Tell me what you discover!"],
 [/water|energy|electric/i,"Start with a simple observation: where is water or electricity being used unnecessarily? 💧💡 Choose one realistic habit to improve, then track it for a few days. Small consistent changes are easier to sustain."],
 [/hello|hi|hey/i,"Hey hey! 🌿 Ready to make something useful out of an everyday material? Tell me what you're working with, or ask me for a challenge!"]
];
function buddyReply(q){for(const [re,a] of chatReplies)if(re.test(q))return a;if(/idea|make|create|project|invent/i.test(q))return "Let's brainstorm! 💡 Tell me which material you have, what you'd like to make (something useful, decorative or educational), and who will use it. I'll help you shape a simple, safe prototype.";if(/recycl/i.test(q))return "Recycling rules vary by location and material. Check the local municipality or waste provider's guidance. In general, keep recyclables clean and dry where required, and don't put uncertain items in a recycling bin just to guess.";return "Interesting question! 🌱 I can help brainstorm reuse projects, school sustainability ideas, waste-reduction habits and eco challenges. Try telling me a material (like paper, fabric or a jar) or a problem you'd like to solve."}
function sendChat(q){if(!q.trim())return;const box=document.getElementById("chatMessages");const u=document.createElement("div");u.className="chat-bubble user";u.textContent=q;box.append(u);const b=document.createElement("div");b.className="chat-bubble bot";b.textContent=buddyReply(q);box.append(b);box.scrollTop=box.scrollHeight}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();const input=document.getElementById("chatInput");sendChat(input.value);input.value=""});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendChat(b.dataset.prompt)));
let currentGame="sort",quizIndex=0,quizScore=0;
const quiz=[{q:"Which is usually the best first step before recycling an item?",a:["Check local rules and item condition","Put everything in one bin","Rinse every material with soap"],correct:0,why:"Local collection rules differ, so checking first helps avoid contamination."},{q:"Which choice can help reduce single-use packaging?",a:["Choose a reusable option when practical","Use two disposable items","Throw packaging into nature"],correct:0,why:"A reusable option can reduce repeated single-use consumption."},{q:"What is a good way to prevent food waste?",a:["Plan meals and store food properly","Buy more than needed","Ignore date and storage guidance"],correct:0,why:"Planning and safe storage help food get used before it spoils."}];
const sortItems=[{name:"Clean paper sheet",opts:["Paper recycling","Food scraps","General waste"],correct:0},{name:"Banana peel",opts:["Paper recycling","Food scraps / compost where accepted","Glass"],correct:1},{name:"Broken ceramic mug",opts:["Glass bottle recycling","Check local guidance / general waste","Paper"],correct:1}];
const matches=[{a:"Old cotton T-shirt",b:"Reusable cleaning cloth"},{a:"Glass jar",b:"Storage for small items"},{a:"Cardboard box",b:"Drawer organiser"}];
function renderGame(which){currentGame=which;document.querySelectorAll(".game-tab").forEach(b=>b.classList.toggle("active",b.dataset.game===which));const area=document.getElementById("gameArea");if(which==="sort"){area.innerHTML='<span class="eyebrow">GAME 01 · WASTE DETECTIVE</span><h3>Sort It! ♻️</h3><p>Choose the most suitable next step. Remember: local recycling rules can differ.</p><div class="game-question" id="sortQuestion"></div><div class="choice-grid" id="sortChoices"></div><p id="sortFeedback" aria-live="polite"></p>';sortRound(0)}else if(which==="quiz"){quizIndex=0;quizScore=0;showQuiz()}else{area.innerHTML='<span class="eyebrow">GAME 03 · SECOND-LIFE MATCH</span><h3>Material Match 🧩</h3><p>Match each material with a sensible reuse idea. Choose one answer for each.</p><div id="matchArea"></div><p id="matchFeedback" aria-live="polite"></p>' ;showMatch()}}
function sortRound(i){const q=sortItems[i];if(!q){document.getElementById("sortQuestion").textContent="You finished the round! Great eco-thinking. 🌟";document.getElementById("sortChoices").innerHTML='<button class="primary-button" id="sortAgain">Play again</button>';document.getElementById("sortAgain").onclick=()=>sortRound(0);if(!state.completed.includes("played-game")){state.completed.push("played-game");addPoints(15,"Arcade round completed!")}return}document.getElementById("sortQuestion").textContent=`Where should you direct: ${q.name}?`;document.getElementById("sortChoices").innerHTML=q.opts.map((o,j)=>`<button class="choice" data-sort="${j}">${o}</button>`).join("");document.getElementById("sortFeedback").textContent=`Item ${i+1} of ${sortItems.length}`;document.getElementById("sortChoices").onclick=e=>{const b=e.target.closest("[data-sort]");if(!b)return;const correct=+b.dataset.sort===q.correct;document.querySelectorAll("[data-sort]").forEach(x=>x.disabled=true);b.classList.add(correct?"correct":"wrong");document.getElementById("sortFeedback").textContent=correct?"Correct! Nice sorting. 🌿":"Not quite — check local disposal guidance for this material.";setTimeout(()=>sortRound(i+1),950)}}
function showQuiz(){const area=document.getElementById("gameArea");if(quizIndex>=quiz.length){area.innerHTML=`<span class="eyebrow">ROUND COMPLETE</span><h3>Quiz finished! ⚡</h3><p>You scored ${quizScore} out of ${quiz.length}. Every answer is a chance to learn.</p><button class="primary-button" id="quizAgain">Play again</button>`;document.getElementById("quizAgain").onclick=()=>{quizIndex=0;quizScore=0;showQuiz()};if(!state.completed.includes("played-game")){state.completed.push("played-game");addPoints(15,"Quiz completed!")}return}const q=quiz[quizIndex];area.innerHTML=`<span class="eyebrow">GAME 02 · ECO QUIZ RUSH · ${quizIndex+1}/${quiz.length}</span><h3>${q.q}</h3><div class="choice-grid">${q.a.map((a,i)=>`<button class="choice" data-quiz="${i}">${a}</button>`).join("")}</div><p id="quizFeedback" aria-live="polite"></p>`;area.querySelector(".choice-grid").onclick=e=>{const b=e.target.closest("[data-quiz]");if(!b)return;area.querySelectorAll("[data-quiz]").forEach(x=>x.disabled=true);const ok=+b.dataset.quiz===q.correct;if(ok)quizScore++;b.classList.add(ok?"correct":"wrong");document.getElementById("quizFeedback").textContent=(ok?"Correct! ":"Good try. ")+q.why;setTimeout(()=>{quizIndex++;showQuiz()},1300)}}
function showMatch(){const area=document.getElementById("matchArea");let idx=0,score=0;function next(){if(idx>=matches.length){area.innerHTML=`<b>Match round complete: ${score}/${matches.length} correct!</b> <button class="primary-button" id="matchAgain">Play again</button>`;document.getElementById("matchAgain").onclick=showMatch;if(!state.completed.includes("played-game")){state.completed.push("played-game");addPoints(15,"Material match completed!")}return}const m=matches[idx];area.innerHTML=`<div class="game-question"><b>${m.a}</b><p>What could it become?</p></div><div class="choice-grid">${[m.b,"Single-use wrapper","Something to throw away"].sort(()=>Math.random()-.5).map(x=>`<button class="choice" data-match="${x===m.b}">${x}</button>`).join("")}</div>`;area.querySelector(".choice-grid").onclick=e=>{const b=e.target.closest("[data-match]");if(!b)return;const ok=b.dataset.match==="true";if(ok)score++;area.querySelectorAll("button").forEach(x=>x.disabled=true);b.classList.add(ok?"correct":"wrong");document.getElementById("matchFeedback").textContent=ok?"Great match!":"Try thinking about a practical second use.";idx++;setTimeout(next,900)}}next()}
document.querySelectorAll(".game-tab").forEach(b=>b.addEventListener("click",()=>renderGame(b.dataset.game)));
const style=document.createElement("style");style.textContent="@keyframes fall{to{transform:translateY(110vh) rotate(480deg);opacity:0}}";document.head.append(style);
renderAll();calcImpact();
