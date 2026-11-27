import { supabase } from "../supabase-client.js";

const $ = id => document.getElementById(id);

let mode = new URLSearchParams(location.search).get("mode") === "signup"
  ? "signup" : "login";

function message(text,error=false){
  $("message").textContent=text;
  $("message").className=error?"message error":"message";
}

function paint(){
  const signup=mode==="signup";
  $("heading").textContent=signup?"Create your account":"Welcome back";
  $("description").textContent=signup
    ?"Register for your personal Academy account."
    :"Sign in to continue learning.";
  $("nameBox").hidden=!signup;
  $("fullName").required=signup;
  $("submitBtn").textContent=signup?"Create account":"Sign in";
  $("switchBtn").textContent=signup
    ?"Already registered? Sign in":"New here? Create an account";
  message("");
}

$("switchBtn").onclick=()=>{
  mode=mode==="login"?"signup":"login";
  paint();
};

$("authForm").addEventListener("submit",async event=>{
  event.preventDefault();
  $("submitBtn").disabled=true;

  try{
    const address=$("email").value.trim();
    const pass=$("password").value;

    if(mode==="signup"){
      const {data,error}=await supabase.auth.signUp({
        email:address,
        password:pass,
        options:{
          data:{full_name:$("fullName").value.trim()},
          emailRedirectTo:new URL("../academy.html",location.href).href
        }
      });

      if(error) throw error;

      if(data.session){
        location.href="../academy.html";
      }else{
        message("Account created. Check your email to confirm your account, then sign in.");
      }
    }else{
      const {error}=await supabase.auth.signInWithPassword({
        email:address,password:pass
      });

      if(error) throw error;

      await supabase.rpc("record_academy_activity",{
        p_event_type:"sign_in",
        p_section:"account"
      });

      location.href=new URLSearchParams(location.search).get("next")==="admin"
        ?"../admin/index.html":"../academy.html";
    }
  }catch(error){
    message(error.message||"Unable to complete your request.",true);
  }finally{
    $("submitBtn").disabled=false;
  }
});

$("googleBtn").onclick=async()=>{
  const {error}=await supabase.auth.signInWithOAuth({
    provider:"google",
    options:{
      redirectTo:new URL("../academy.html",location.href).href
    }
  });
  if(error) message(error.message,true);
};

$("forgotBtn").onclick=async()=>{
  const address=$("email").value.trim();
  if(!address) return message("Enter your email address first.",true);

  const {error}=await supabase.auth.resetPasswordForEmail(address,{
    redirectTo:new URL("./reset-password.html",location.href).href
  });

  message(error?"Unable to send reset email.": "If that account exists, a password-reset email has been sent.",!!error);
};

paint();
