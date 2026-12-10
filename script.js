// Official starter data: https://github.com/cpit405/lab-05
const rows = document.querySelector('#player-rows');
const search = document.querySelector('#search');
const teams = document.querySelector('#team-filter');
let sortKey = 'points';
let direction = -1;
for (const team of [...new Set(data.map(player => player.team))].sort()) {
 const option = document.createElement('option'); option.value = team; option.textContent = team; teams.append(option);
}
function render() {
 const query = search.value.trim().toLowerCase();
 const selected = data.filter(player => player.name.toLowerCase().includes(query) && (teams.value === 'all' || player.team === teams.value));
 selected.sort((a,b) => direction * (typeof a[sortKey] === 'number' ? a[sortKey]-b[sortKey] : a[sortKey].localeCompare(b[sortKey])));
 rows.replaceChildren();
 for (const player of selected) {
  const row = document.createElement('tr'); row.tabIndex = 0; row.dataset.index = data.indexOf(player);
  for (const key of ['name','team','points','rebounds','assists']) {const cell=document.createElement('td');cell.textContent=player[key];row.append(cell);}
  rows.append(row);
 }
 if (!selected.length) {const row=rows.insertRow(); const cell=row.insertCell();cell.colSpan=5;cell.textContent='No players match your search.';}
 document.querySelector('#count').textContent = `${selected.length} of ${data.length} players`;
 document.querySelectorAll('th').forEach(th=>{const key=th.querySelector('button').dataset.sort;th.setAttribute('aria-sort',key===sortKey?(direction===1?'ascending':'descending'):'none');});
 const chart = document.querySelector('#chart'); chart.replaceChildren();
 for (const player of selected.slice(0,10)) {const bar=document.createElement('div');bar.textContent=`${player.name}: ${player.points}`;bar.style.cssText=`background:#2578b5;color:white;margin:8px 0;padding:5px;width:${Math.max(30,player.points/40*100)}%`;chart.append(bar);}
}
search.addEventListener('input',render);teams.addEventListener('change',render);
document.querySelector('thead').addEventListener('click',event=>{const button=event.target.closest('[data-sort]');if(!button)return;direction=sortKey===button.dataset.sort?-direction:1;sortKey=button.dataset.sort;render();});
document.querySelector('#dark-mode-toggle').addEventListener('click',event=>{const dark=document.body.classList.toggle('dark-mode');event.currentTarget.setAttribute('aria-pressed',String(dark));});
function detail(event){const row=event.target.closest('tr[data-index]');if(!row)return;const player=data[Number(row.dataset.index)];document.querySelector('#detail').textContent=`${player.name}: ${player.blocks} blocks, ${player.turnovers} turnovers per game.`;}
rows.addEventListener('mouseover',detail);rows.addEventListener('focusin',detail);render();
