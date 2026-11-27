import { supabase } from "../supabase-client.js";

const root = new URL("../", import.meta.url);
const loginUrl = new URL("auth/login.html", root).href;
const showFailure = message => {
  document.body.innerHTML = "";
  const main = document.createElement("main");
  main.style.cssText = "max-width:680px;margin:12vh auto;padding:28px;font:16px/1.6 Arial;background:#fff;border-radius:18px;color:#291c43";
  const heading = document.createElement("h1");
  heading.textContent = "Academy account check";
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  const link = document.createElement("a");
  link.href = loginUrl;
  link.textContent = "Return to sign in";
  main.append(heading, paragraph, link);
  document.body.append(main);
  document.body.style.visibility = "visible";
};

(async () => {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!session) {
      location.replace(loginUrl);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id,email,full_name,role,account_status")
      .eq("id", session.user.id)
      .single();

    if (profileError) throw new Error("Your Academy profile could not be loaded. Run the supplied Supabase schema if this is a new setup. " + profileError.message);
    if (profile.account_status !== "active") {
      await supabase.auth.signOut();
      location.replace(loginUrl);
      return;
    }

    window.__academyUser = session.user;
    window.__academyProfile = profile;
    await supabase.rpc("record_academy_activity", {
      p_event_type: "section_open",
      p_section: "full-learning-portal"
    });

    document.body.style.visibility = "visible";
    const app = document.createElement("script");
    app.src = new URL("./app.js", import.meta.url).href;
    app.onerror = () => showFailure("The learning portal script could not be loaded. Refresh the page or check the deployed files.");
    document.body.append(app);
  } catch (error) {
    showFailure(error?.message || "Unable to verify your Academy account.");
  }
})();
