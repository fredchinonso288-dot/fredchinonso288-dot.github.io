/* Account- and device-scoped automatic study session for the course portal. */
(function(){
'use strict';
const user=window.__academyUser;
if(!user?.id)return;
let deviceId=localStorage.getItem('apostle_academy_timer_device');
if(!deviceId){deviceId=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();localStorage.setItem('apostle_academy_timer_device',deviceId);}
const store='apostleAcademy_v3_'+user.id+'_'+deviceId;
const beatKey=store+'_heartbeat',lockKey=store+'_active_tab';
const tab=sessionStorage.getItem(store+'_tab')||(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random());
sessionStorage.setItem(store+'_tab',tab);
const monday=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const fresh=()=>({xp:0,completed:[],quizAwards:[],ctfDone:false,weeklyBonus:[],week:monday(),entries:{},runningSince:null,activeDate:null,manualPause:false});
let data;try{data=JSON.parse(localStorage.getItem(store))||fresh();}catch{data=fresh();}
if(!data.entries)data=fresh();
const save=()=>localStorage.setItem(store,JSON.stringify(data));
function pause(){
 if(!data.runningSince)return;
 try{const lock=JSON.parse(localStorage.getItem(lockKey)||'null');if(lock&&lock.tab!==tab&&Date.now()-Number(lock.at)<45000)return;}catch{}
 const now=Date.now(),beat=Number(localStorage.getItem(beatKey)||data.runningSince);
 const end=Math.min(now,beat+60000),elapsed=Math.max(0,end-data.runningSince),day=data.activeDate||today();
 data.entries[day]=(data.entries[day]||0)+elapsed;data.runningSince=null;data.activeDate=null;
 localStorage.removeItem(beatKey);
 try{const lock=JSON.parse(localStorage.getItem(lockKey)||'null');if(lock?.tab===tab)localStorage.removeItem(lockKey);}catch{}
 save();
}
function start(){
 const now=Date.now();
 try{const lock=JSON.parse(localStorage.getItem(lockKey)||'null');if(lock&&lock.tab!==tab&&now-Number(lock.at)<45000)return false;}catch{}
 if(data.runningSince)pause();
 data.runningSince=Date.now();data.activeDate=today();data.manualPause=false;
 localStorage.setItem(beatKey,String(now));localStorage.setItem(lockKey,JSON.stringify({tab,at:now}));save();return true;
}
function render(){
 if(data.week!==monday()){data.week=monday();data.entries={};data.weeklyBonus=[];save();}
 const total=Object.values(data.entries).reduce((a,b)=>a+b,0)+(data.runningSince?Date.now()-data.runningSince:0);
 const el=document.getElementById('portalStudyStatus');
 if(el){const h=Math.floor(total/3600000),m=Math.floor(total%3600000/60000);el.textContent=`Study tracking · ${h}h ${m}m this week`+(data.runningSince?' · active':' · another tab may be active');}
}
const status=document.createElement('span');status.id='portalStudyStatus';status.className='portal-study-status';
const bar=document.querySelector('.portal-account');if(bar)bar.append(status);
if(!document.hidden)start();
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else{try{data=JSON.parse(localStorage.getItem(store))||data;}catch{}if(!data.manualPause)start();render();}});
window.addEventListener('pagehide',pause);
window.addEventListener('beforeunload',pause);
setInterval(()=>{if(data.runningSince){const now=Date.now();try{const lock=JSON.parse(localStorage.getItem(lockKey)||'null');if(lock&&lock.tab!==tab&&now-Number(lock.at)>=45000){start();}else if(!lock||lock.tab===tab){localStorage.setItem(beatKey,String(now));localStorage.setItem(lockKey,JSON.stringify({tab,at:now}));save();}}catch{}}render();},30000);
setInterval(render,1000);render();
window.addEventListener('storage',e=>{if(e.key===store&&e.newValue){try{data=JSON.parse(e.newValue);render();if(!document.hidden&&!data.runningSince&&!data.manualPause)start();}catch{}}});
})();
