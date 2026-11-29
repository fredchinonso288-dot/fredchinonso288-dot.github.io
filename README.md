# The Apostle Cybersecurity Bible & Academy

A mobile-first cybersecurity reference and account-protected learning academy by Apostle Praise Chinonso.

## Main pages

- `index.html` — Cybersecurity Bible and quick-reference material.
- `academy.html` — Signed-in student dashboard, 14-day study cycle, automatic study timer, weekly goal, journal, quiz and CTF challenge.
- `academy/index.html` — Full course portal with searchable Cybersecurity, Networking and Programming tracks.
- `admin/index.html` — Existing admin area for authorised administrator accounts.
- `auth/login.html` — Existing sign-in page.
- `privacy.html` and `terms.html` — Public legal information pages.

## Expanded learning library

The course portal contains **49 course lessons**:

- 19 Cybersecurity lessons, from foundations through SOC, SIEM, digital forensics, incident response, cloud security, Red Hat Enterprise Linux, Active Directory, GRC and CTF practice.
- 12 Networking lessons, including OSI/TCP-IP, IPv4, subnetting, routing, DNS/DHCP, wireless, firewalls, monitoring and troubleshooting.
- 18 Programming lessons, including Python, Python for security, HTML, CSS, JavaScript, C, C++, Java, SQL, Git/GitHub, React, Node.js, full-stack architecture, software engineering and application security.

Each lesson includes original teaching notes, learning outcomes, a practical assignment, command examples with explanations where relevant, a three-question knowledge check with feedback, reflection and further-reading links. Lesson completion requires recorded practical evidence and a passing knowledge check. A perfect quiz earns a one-time XP bonus.

CTF practice is intended for authorised training platforms and isolated labs. The Academy does not reveal challenge solutions before the learner attempts them.

## Study timer and progress privacy

The timer starts when an authenticated student opens the dashboard or course portal and pauses when the page is hidden or left. A heartbeat limits recovery after an unexpected browser shutdown. A tab lock reduces double counting when the same device has multiple tabs open.

Study time, lesson completion, notes and XP are stored in browser local storage, keyed by the signed-in account and this browser/device. They are **not synchronised between devices** and clearing browser storage can remove local progress. Students should use the built-in export backup regularly. This timer is a local study aid, not an attendance or payroll-grade record.

Supabase continues to provide authentication and account/profile checks. No Supabase service-role key is included. No additional database migration is required for the local timer.

## Deploying with Netlify

The configured site is `https://apostle-cybersecurity-academy.netlify.app/`. The expected Netlify settings are:

- Production branch: `main`
- Base directory: blank
- Build command: blank
- Publish directory: `.`

The service worker cache was advanced to `apostle-academy-v5` so returning browsers can fetch the updated course files.

## Safety and documentation

Use scanning and testing examples only on systems you own or have explicit written authorisation to assess. Keep client evidence, personal data, passwords, API secrets and private keys out of public repositories. Report only tests that were actually performed.

## Validation status

See `BUILD-VERIFICATION.txt` for the checks run on this release and the remaining live checks that require the deployed Netlify site and a real signed-in test account.
