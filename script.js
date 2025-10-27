// Random Load Balancer Simulation
const serversRange = document.getElementById('serversRange');
const serverCountLabel = document.getElementById('serverCountLabel');
const rateSlider = document.getElementById('rate');
const rateLabel = document.getElementById('rateLabel');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const serversArea = document.getElementById('serversArea');
const logArea = document.getElementById('logArea');
const clearLog = document.getElementById('clearLog');

let servers = [];
let running = false;
let intervalId = null;
let reqId = 0;
let requestRate = parseInt(rateSlider.value, 10);

function createServers(n){
  servers = [];
  serversArea.innerHTML = '';
  for(let i=0;i<n;i++){
    const s = { id: i+1, handled: 0 };
    servers.push(s);
    const card = document.createElement('div');
    card.className = 'server-card';
    card.id = 'server-'+s.id;
    card.innerHTML = `<div class="server-header"><div><div class="server-id">Server-${s.id}</div><div class="server-load">Handled: <span class="count">0</span></div></div><div class="server-status">●</div></div><div class="load-bar"><div class="load-fill" style="width:0%"></div></div>`;
    serversArea.appendChild(card);
  }
}

function pickRandomServer(){
  const idx = Math.floor(Math.random()*servers.length);
  return servers[idx];
}

function sendRequest(){
  if(!running) return;
  reqId++;
  const id = reqId;
  const target = pickRandomServer();
  target.handled++;
  updateServerCard(target);
  animateRequest(target, id);
  appendLog(`Req#${id} → Server-${target.id}`);
}

function updateServerCard(s){
  const card = document.getElementById('server-'+s.id);
  if(!card) return;
  const countEl = card.querySelector('.count');
  countEl.textContent = s.handled;
  const total = servers.reduce((a,b)=>a+b.handled,0);
  const pct = total ? Math.round((s.handled/total)*100) : 0;
  const fill = card.querySelector('.load-fill');
  fill.style.width = pct + '%';
}

function animateRequest(target, id){
  const card = document.getElementById('server-'+target.id);
  const bubble = document.createElement('div');
  bubble.className = 'request-bubble';
  bubble.textContent = 'Req#'+id;
  card.appendChild(bubble);
  setTimeout(()=>{ bubble.remove(); }, 900);
}

function appendLog(text){
  const line = document.createElement('div');
  line.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
  logArea.prepend(line);
  // keep log to 200 lines max
  while(logArea.childElementCount > 200) logArea.removeChild(logArea.lastChild);
}

serversRange.addEventListener('input', ()=>{
  const n = parseInt(serversRange.value,10);
  serverCountLabel.textContent = n;
  createServers(n);
});

rateSlider.addEventListener('input', ()=>{
  requestRate = parseInt(rateSlider.value,10);
  rateLabel.textContent = requestRate;
  if(running){
    restartInterval();
  }
});

startBtn.addEventListener('click', ()=>{
  if(running) return;
  running = true;
  startBtn.disabled = true;
  stopBtn.disabled = false;
  serversRange.disabled = true;
  rateSlider.disabled = true;
  appendLog('Simulation started');
  restartInterval();
});

stopBtn.addEventListener('click', ()=>{
  if(!running) return;
  running = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  serversRange.disabled = false;
  rateSlider.disabled = false;
  clearInterval(intervalId);
  appendLog('Simulation stopped');
});

resetBtn.addEventListener('click', ()=>{
  stopBtn.click();
  reqId = 0;
  createServers(parseInt(serversRange.value,10));
  logArea.innerHTML = '';
  appendLog('Simulation reset');
});

clearLog.addEventListener('click', ()=>{ logArea.innerHTML = ''; appendLog('Log cleared'); });

function restartInterval(){
  clearInterval(intervalId);
  // requestRate requests per second; interval tick = 1000ms / requestRate
  const tick = Math.max(100, Math.floor(1000/requestRate));
  intervalId = setInterval(()=>{ sendRequest(); }, tick);
}

// init
serverCountLabel.textContent = serversRange.value;
rateLabel.textContent = rateSlider.value;
createServers(parseInt(serversRange.value,10));
appendLog('Ready — press Start to simulate');
