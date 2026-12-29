import { analyzeIssue, markdownBrief } from '/analysis.js';
const demo = [
  { title: 'Export crashes on large CSV files', body: 'Steps to reproduce: select a CSV over 50MB and click Export. Expected: a download. Actual: the app crashes instead. Browser Chrome 121, version 2.4.' },
  { title: 'Could you add a dark mode?', body: 'How do I enable a dark theme? It would help when working at night.' },
  { title: 'Sync silently stopped working', body: 'It worked yesterday but now changes do not appear on my laptop.' }
];
let issues = JSON.parse(localStorage.getItem('firstresponse-issues') || 'null') || demo;
let selected = 0;
let query = '';
let priorityFilter = 'all';
let profile = JSON.parse(localStorage.getItem('firstresponse-profile') || 'null');
let reviewed = JSON.parse(localStorage.getItem('firstresponse-reviewed') || '{}');
const $ = id => document.getElementById(id);
function visibleIssues(){return issues.map((issue,i)=>({issue,i,a:analyzeIssue(issue)})).filter(x=>(priorityFilter==='all'||x.a.priority===priorityFilter)&&x.issue.title.toLowerCase().includes(query.toLowerCase()))}
function renderQueue(){const visible=visibleIssues(); $('issueCount').textContent=issues.length; $('queue').innerHTML=visible.length?visible.map(({issue,i,a})=>`<article class="issue-card ${i===selected?'active':''}" data-index="${i}"><h3>${escapeHtml(issue.title)}</h3><span class="meta">${issue.source||'Local issue'} · ${reviewed[i]?'Reviewed':'Needs review'}</span><br><span class="pill">${a.priority}</span></article>`).join(''):'<p class="meta">No matching issues.</p>';document.querySelectorAll('.issue-card').forEach(c=>c.onclick=()=>{selected=Number(c.dataset.index);render()}) }
function responseText(issue,a){return `Thanks for the report! We’ve triaged this as ${a.priority}. ${a.missing.length?'Could you add the missing details above so we can reproduce it reliably?':'We have enough detail to begin reproducing this. We’ll follow up with what we find.'}`}
function render(){const issue=issues[selected]||issues[0];if(!issue)return;const a=analyzeIssue(issue);$('issueTitle').textContent=issue.title;$('issueSource').textContent=issue.url||issue.source||'Local issue';$('markDone').textContent=reviewed[selected]?'Reviewed ✓':'Mark reviewed';$('brief').innerHTML=`<div class="brief-grid"><div><div class="section-label">PRIORITY</div><div class="metric ${a.priority.toLowerCase()}">${a.priority}</div></div><div><div class="section-label">CONFIDENCE</div><div class="metric confidence">${a.confidence}</div></div></div><div class="block"><h3>Signals</h3>${a.labels.map(x=>`<span class="tag">${x}</span>`).join('')}</div><div class="block"><h3>Original report</h3><div class="response">${escapeHtml(issue.body)}</div></div><div class="block"><h3>Missing information</h3>${a.missing.length?a.missing.map(x=>`<div class="check">○ <span>${x}</span></div>`).join(''):'<div class="check">✓ <span>Enough detail for reproduction</span></div>'}</div><div class="block"><h3>Suggested maintainer response</h3><div class="response">${escapeHtml(responseText(issue,a))}</div></div>`;renderQueue()}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
$('copyBrief').onclick=async()=>{await navigator.clipboard.writeText(markdownBrief(issues[selected],analyzeIssue(issues[selected])));$('copyBrief').textContent='Copied ✓';setTimeout(()=>$('copyBrief').textContent='Copy brief',1500)};
$('copyResponse').onclick=async()=>{const a=analyzeIssue(issues[selected]);await navigator.clipboard.writeText(responseText(issues[selected],a));$('copyResponse').textContent='Copied ✓';setTimeout(()=>$('copyResponse').textContent='Copy response',1500)};
$('markDone').onclick=()=>{reviewed[selected]=!reviewed[selected];localStorage.setItem('firstresponse-reviewed',JSON.stringify(reviewed));render()};
$('authButton').onclick=()=>{if(profile){profile=null;localStorage.removeItem('firstresponse-profile');updateAuth()}else{$('authDialog').showModal();$('nameInput').focus()}};
$('authForm').onsubmit=()=>{profile={name:$('nameInput').value.trim(),email:$('emailInput').value.trim()};localStorage.setItem('firstresponse-profile',JSON.stringify(profile));updateAuth();if(!localStorage.getItem('firstresponse-welcomed'))$('welcomeDialog').showModal()};
$('startTour').onclick=()=>{$('welcomeDialog').close();localStorage.setItem('firstresponse-welcomed','1')};
$('skipTour').onclick=()=>{$('welcomeDialog').close();localStorage.setItem('firstresponse-welcomed','1')};
$('showTour').onclick=()=>{$('welcomeDialog').showModal()};
function updateAuth(){if(profile){$('authButton').textContent='Sign out';$('workspaceLabel').textContent=`Hi, ${profile.name.split(' ')[0]}`}else{$('authButton').textContent='Sign in';$('workspaceLabel').textContent='Local workspace'}}
$('search').oninput=e=>{query=e.target.value;renderQueue()};
$('filter').onchange=e=>{priorityFilter=e.target.value;renderQueue()};
$('newIssue').onclick=()=>{$('issueDialog').showModal();$('titleInput').focus()};
$('connectRepo').onclick=()=>{$('repoDialog').showModal();$('repoInput').focus()};
$('repoForm').onsubmit=async event=>{event.preventDefault();const input=$('repoInput').value.trim();const match=input.match(/github\.com\/([^/]+)\/([^/#?]+)/i);if(!match){$('repoError').textContent='Enter a GitHub URL like https://github.com/owner/repository';return}const owner=match[1],repo=match[2].replace(/\.git$/,'');$('loadRepo').disabled=true;$('loadRepo').textContent='Fetching…';$('repoError').textContent='';try{const response=await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/issues?state=open&per_page=30`);if(!response.ok)throw new Error(response.status===404?'Repository not found or private.':'GitHub API request failed.');const data=await response.json();const fetched=data.filter(item=>!item.pull_request).map(item=>({title:item.title,body:item.body||'No issue description provided.',url:item.html_url,source:`${owner}/${repo}`}));if(!fetched.length)throw new Error('No open issues found in this repository.');issues=fetched;selected=0;localStorage.setItem('firstresponse-issues',JSON.stringify(issues));localStorage.setItem('firstresponse-repo',`${owner}/${repo}`);$('repoDialog').close();render()}catch(error){$('repoError').textContent=error.message}finally{$('loadRepo').disabled=false;$('loadRepo').textContent='Fetch open issues'}};
$('issueForm').onsubmit=()=>{issues.unshift({title:$('titleInput').value,body:$('bodyInput').value});localStorage.setItem('firstresponse-issues',JSON.stringify(issues));selected=0;render()};
render();
updateAuth();
if(!localStorage.getItem('firstresponse-welcomed'))setTimeout(()=>$('welcomeDialog').showModal(),500);
