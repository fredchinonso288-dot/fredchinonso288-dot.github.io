# THE APOSTLE CYBERSECURITY ACADEMY

A practical, account-protected learning portal with a 14-day study cycle, local study-time tracking, course library, quizzes, CTF practice, learning notes and an administrator dashboard.

## Main entry points

- `index.html` — The Apostle Cybersecurity Bible reference.
- `academy.html` — Signed-in Academy dashboard, study timer, 14-day cycle, course library, knowledge check, CTF and journal.
- `academy/index.html` — Signed-in searchable Cybersecurity, Networking and Programming lesson portal.
- `auth/login.html` — Email/password and Google sign-in.
- `admin/index.html` — Administrator-only user and activity view.
- `privacy.html` and `terms.html` — Legal information.

## Learning content

The main course library contains 33 structured lessons across:
- Cybersecurity foundations.
- Windows command line, PowerShell and event logs.
- Linux and Red Hat Enterprise Linux.
- Networking, TCP/IP, IPv4, subnetting, DNS, DHCP and routing.
- Wireshark, tcpdump, Nmap, Suricata and Snort.
- SOC operations, SIEM, detection engineering and incident response.
- HTTP, web application security and Burp Suite.
- Digital forensics and evidence handling.
- Active Directory, enterprise IAM, governance, risk and compliance.
- Cloud security.
- Programming and automation: Python, Bash, PowerShell, HTML, CSS, JavaScript, SQL, C/C++, React and Node.js.

Each course-library lesson includes a concept explanation, why it matters, command/tool examples with purpose, a practical lab and a knowledge check. The 14-day study cycle is designed around two hours per day and a 14-hour weekly target. Cybersecurity practice must remain within systems and networks the learner owns or is explicitly authorised to test. The CTF challenge intentionally does not display its solution before the learner attempts it.

## Study timer and progress privacy

- The dashboard timer starts automatically after a signed-in user enters the visible Academy page.
- It pauses when the page is hidden, the browser window loses focus, the page is closed or the learner navigates away.
- A local heartbeat/lease prevents two tabs on the same browser from counting the same study period twice.
- Time, course-library completion, journal notes and the separate lesson portal's progress are stored in browser `localStorage`, keyed by the signed-in Supabase user ID.
- These learning records are local to that browser/device. They are not synchronised to other devices.
- The timer commits progress approximately every second and limits recovery after an abrupt browser shutdown to avoid counting long periods when the learner was not present.
- Use **Export progress backup** regularly. Clearing browser storage or changing browsers/devices can remove locally stored progress.

Supabase stores account profiles and account activity events. It does not receive the local study timer totals or local lesson notes.

## Supabase configuration

The project uses the Supabase project configured in `supabase-config.js`. The browser uses a Supabase publishable key; never place a Supabase `service_role` key or other secret in client-side files.

The SQL in `supabase/schema.sql` creates:
- `profiles` with student/admin role and active/suspended account status.
- `activity_logs` for sign-in, Academy-open and section-open events.
- A profile-creation trigger for new Auth users.
- Row Level Security policies for student-owned records and administrator visibility.

The existing schema is retained. If setting up a fresh Supabase project, run the complete `supabase/schema.sql` in the Supabase SQL Editor. Existing installations should not rerun or alter their schema unless the project owner intends to apply the current SQL.

To grant the first administrator, run a reviewed SQL update in Supabase using the exact email address of the intended account. Do not grant administrator access to an unverified address.

## Authentication URLs

For the current Netlify deployment, configure Supabase Auth Site URL and Redirect URLs to include:

- `https://apostle-cybersecurity-academy.netlify.app`
- `https://apostle-cybersecurity-academy.netlify.app/**`

Google OAuth must retain the Supabase callback URL shown in the Supabase Google provider settings. Keep the existing verified Google OAuth client; do not publish client secrets in this repository.

## Deployment

This is a static site. The Netlify publish directory should be the repository root (`.`). If Netlify is connected to the GitHub repository, pushing the completed files to the configured production branch triggers a deployment.

After deployment:
1. Open the Netlify URL in a private browser window.
2. Test email/password sign-in and Google sign-in.
3. Open `academy.html` and confirm the account label appears.
4. Confirm the timer starts automatically, pauses when the tab is hidden, and resumes when the page becomes visible again.
5. Open the course library and nested lesson portal.
6. Test the admin page with an authorised administrator account.
7. Test the installed PWA after the new service worker has activated.

## Technical notes

- UTF-8 is used for HTML, JavaScript, CSS, JSON and SQL text files.
- `service-worker.js` uses cache version `apostle-academy-v5` and includes the nested Academy, authentication, administration and legal pages.
- The service worker uses network-first requests with a cached fallback. Authentication still requires a network connection to Supabase.
- The project does not include backend service credentials, tracking pixels or third-party advertising code.
