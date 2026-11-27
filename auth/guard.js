import {supabase} from "../supabase-client.js";

(async()=>{
  function fail(message){
    document.body.innerHTML=
      '<main style="max-width:650px;margin:12vh auto;padding:28px;font:16px/1.6 Arial;background:white;border-radius:18px;color:#291c43"><h1>Academy account check</h1><p id="error"></p><a href="./auth/login.html">Sign in</a></main>';
    document.getElementById("error").textContent=message;
    document.body.style.visibility="visible";
    window.__academyAuthResolve?.(null);
  }

  try{
    const {data:{session},error}=await supabase.auth.getSession();
    if(error) throw error;

    if(!session){
      location.replace("./auth/login.html");
      return;
    }

    const {data:profile,error:profileError}=await supabase
      .from("profiles")
      .select("id,email,full_name,role,account_status")
      .eq("id",session.user.id)
      .single();

    if(profileError) throw new Error(
      "Your account profile could not be loaded. Please run supabase/schema.sql in Supabase SQL Editor. "+profileError.message
    );

    if(profile.account_status!=="active"){
      await supabase.auth.signOut();
      location.replace("./auth/login.html");
      return;
    }

    window.__academyUser=session.user;
    window.__academyProfile=profile;

    await supabase.rpc("record_academy_activity",{
      p_event_type:"academy_open",
      p_section:"academy"
    });

    const bar=document.getElementById("academyAccountBar");
    if(bar){
      document.getElementById("academyUserLabel").textContent=
        profile.full_name||profile.email||"Academy member";

      bar.hidden=false;

      if(profile.role==="admin"){
        document.getElementById("academyAdminLink").hidden=false;
      }

      document.getElementById("academyLogout").onclick=async()=>{
        await supabase.auth.signOut();
        location.href="./auth/login.html";
      };
    }

    // Record internal Academy section navigation only.
    document.addEventListener("click",event=>{
      const link=event.target.closest("a");
      if(!link) return;
      if(link.origin!==location.origin) return;

      const section=(link.textContent||link.getAttribute("href")||"Academy section")
        .trim().slice(0,80);

      supabase.rpc("record_academy_activity",{
        p_event_type:"section_open",
        p_section:section
      });
    },true);

    window.__academyAuthResolve?.(session.user);
    document.body.style.visibility="visible";

  }catch(error){
    fail(error.message||"Unable to verify your Academy account.");
  }
})();
