import {supabase} from "../supabase-client.js";

const $=id=>document.getElementById(id);
let profiles=[];

function say(text,error=false){
  $("status").textContent=text;
  $("status").style.color=error?"#b42348":"#176c50";
}

function date(value){
  return value?new Date(value).toLocaleString():"Never";
}

function csv(value){
  return '"'+String(value??"").replaceAll('"','""')+'"';
}

$("exportBtn").onclick=()=>{
  const header=["Name","Email","Role","Status","Registered","Last seen"];
  const rows=profiles.map(p=>[
    p.full_name,p.email,p.role,p.account_status,p.created_at,p.last_seen_at
  ]);
  const output=[header,...rows].map(row=>row.map(csv).join(",")).join("\r\n");
  const blob=new Blob([output],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download="academy-users.csv";
  a.click();
  URL.revokeObjectURL(url);
};

$("logoutBtn").onclick=async()=>{
  await supabase.auth.signOut();
  location.href="../auth/login.html";
};

$("refreshBtn").onclick=load;

async function load(){
  say("Checking administrator permissions...");

  const {data:{session}}=await supabase.auth.getSession();

  if(!session){
    location.replace("../auth/login.html?next=admin");
    return;
  }

  const {data:me,error:meError}=await supabase
    .from("profiles")
    .select("role,account_status")
    .eq("id",session.user.id)
    .single();

  if(meError) throw meError;

  if(me.role!=="admin"||me.account_status!=="active"){
    document.body.innerHTML=
      "<main style='max-width:600px;margin:10vh auto;padding:25px;font:16px Arial'><h1>Administrator access only</h1><p>This account has not been assigned administrator privileges.</p><a href='../academy.html'>Return to Academy</a></main>";
    return;
  }

  say("Loading users and activity...");

  const [p,e]=await Promise.all([
    supabase.from("profiles")
      .select("id,email,full_name,role,account_status,created_at,last_seen_at")
      .order("created_at",{ascending:false}),
    supabase.from("activity_logs")
      .select("user_id,event_type,section,created_at")
      .order("created_at",{ascending:false})
      .limit(500)
  ]);

  if(p.error) throw p.error;
  if(e.error) throw e.error;

  profiles=p.data||[];

  $("totalUsers").textContent=profiles.length;
  $("activeUsers").textContent=
    profiles.filter(p=>p.account_status==="active").length;
  $("seenToday").textContent=
    profiles.filter(p=>p.last_seen_at&&
      new Date(p.last_seen_at).toDateString()===new Date().toDateString()
    ).length;

  const body=$("usersBody");
  body.replaceChildren();

  for(const p of profiles){
    const tr=document.createElement("tr");

    for(const value of [
      p.full_name||"—",
      p.email||"—",
      p.role,
      p.account_status,
      date(p.created_at),
      date(p.last_seen_at)
    ]){
      const td=document.createElement("td");
      td.textContent=value;
      tr.append(td);
    }

    body.append(tr);
  }

  const events=$("eventsBody");
  events.replaceChildren();

  const byId=new Map(profiles.map(p=>[p.id,p]));

  for(const event of e.data||[]){
    const tr=document.createElement("tr");
    const p=byId.get(event.user_id);

    for(const value of [
      p?.email||event.user_id,
      event.event_type,
      event.section||"—",
      date(event.created_at)
    ]){
      const td=document.createElement("td");
      td.textContent=value;
      tr.append(td);
    }

    events.append(tr);
  }

  say("Loaded "+profiles.length+" accounts and "+(e.data||[]).length+" activity records.");
}

load().catch(error=>say(error.message,true));
