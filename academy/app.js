"use strict";

/*
 APOSTLE PRAISE ACADEMY
 Curriculum, progress, quizzes and XP.
*/

const curriculum = {

cyber: [

["Introduction to Cybersecurity","Foundation",
"Understand cybersecurity, its purpose and the major security principles.",
["Confidentiality, Integrity and Availability (CIA).",
"Threats, vulnerabilities and risks.",
"Security controls and defense in depth.",
"Ethics and authorization in security testing."],
"Explain how the CIA triad protects information.",
"Identify three security threats.",
"Create a personal cybersecurity glossary."],

["Computer Operating Systems","Foundation",
"Understand the systems that power computers.",
["Windows architecture.",
"Linux distributions.",
"Kali Linux and Ubuntu.",
"Red Hat Enterprise Linux.",
"Filesystems, processes and permissions."],
"Explain the difference between Linux and Windows.",
"Identify five Linux directories.",
"Install and explore a Linux virtual machine."],

["Linux Command Line","Beginner",
"Develop practical Linux terminal skills.",
["pwd, ls and cd.",
"mkdir, touch and cp.",
"mv, rm and cat.",
"grep, find and less.",
"sudo, chmod and chown.",
"Processes and services."],
"Navigate the filesystem using terminal commands.",
"Create a directory structure and manage permissions.",
"Document your commands and their output."],

["Networking for Security Analysts","Beginner",
"Understand network communication and security.",
["TCP/IP.",
"OSI model.",
"IPv4 and IPv6.",
"Ports and protocols.",
"DNS and DHCP.",
"TCP and UDP."],
"Explain how a browser connects to a website.",
"Identify common network ports.",
"Use ping, ip and ss."],

["Security Fundamentals","Beginner",
"Learn common security threats and defenses.",
["Malware and ransomware.",
"Phishing and social engineering.",
"Authentication and authorization.",
"Encryption and hashing.",
"MFA and access control."],
"Differentiate encryption from hashing.",
"Identify phishing indicators.",
"Design a basic security awareness checklist."],

["Reconnaissance and OSINT","Intermediate",
"Learn authorized information gathering.",
["Passive reconnaissance.",
"Active reconnaissance.",
"WHOIS.",
"DNS records.",
"Subdomain discovery.",
"Asset inventory."],
"Explain the difference between passive and active reconnaissance.",
"Research a domain you own or have permission to assess.",
"Document findings and scope."],

["Nmap and Network Scanning","Intermediate",
"Discover hosts, ports and network services.",
["Host discovery.",
"Port scanning.",
"Service detection.",
"Operating system detection.",
"Scan interpretation.",
"False positives."],
"Interpret an Nmap scan.",
"Scan your own isolated lab.",
"Document exposed services."],

["Wireshark and Packet Analysis","Intermediate",
"Investigate network traffic.",
["Packet capture.",
"Display filters.",
"TCP handshakes.",
"DNS analysis.",
"HTTP analysis.",
"Suspicious traffic indicators."],
"Capture DNS and ICMP traffic in your lab.",
"Filter packets and explain their contents.",
"Write a short packet investigation report."],

["Web Application Security","Intermediate",
"Understand common web application weaknesses.",
["HTTP requests and responses.",
"Cookies and sessions.",
"Authentication weaknesses.",
"Cross-site scripting.",
"SQL injection.",
"Access control."],
"Explain the OWASP Top 10.",
"Inspect requests using browser developer tools.",
"Practice only on intentionally vulnerable applications."],

["Burp Suite","Intermediate",
"Learn web application traffic inspection.",
["Proxy configuration.",
"HTTP history.",
"Repeater.",
"Intruder.",
"Decoder.",
"Target scope."],
"Intercept a request in your authorized lab.",
"Modify a harmless request using Repeater.",
"Document the observed response."],

["SOC Analyst Fundamentals","Intermediate",
"Develop security operations skills.",
["SOC structure.",
"Security monitoring.",
"Alert triage.",
"Incident escalation.",
"Log analysis.",
"Detection engineering."],
"Classify a simulated security alert.",
"Write a basic incident timeline.",
"Explain when an alert requires escalation."],

["SIEM and Log Management","Advanced",
"Learn centralized security monitoring.",
["SIEM architecture.",
"Log ingestion.",
"Event correlation.",
"Detection rules.",
"Dashboards.",
"False positive management."],
"Explain SIEM correlation.",
"Analyze sample authentication logs.",
"Write a basic detection rule."],

["Digital Forensics","Advanced",
"Understand evidence collection and investigation.",
["Evidence preservation.",
"Chain of custody.",
"Disk imaging.",
"File metadata.",
"Timeline analysis.",
"Memory forensics."],
"Explain evidence integrity.",
"Analyze sample file metadata.",
"Prepare an evidence handling report."],

["Incident Response","Advanced",
"Learn how organizations respond to attacks.",
["Preparation.",
"Identification.",
"Containment.",
"Eradication.",
"Recovery.",
"Lessons learned."],
"Develop a ransomware response checklist.",
"Create a simulated incident report.",
"Explain the incident response lifecycle."],

["Cloud Security","Advanced",
"Understand cloud infrastructure protection.",
["Cloud service models.",
"IaaS, PaaS and SaaS.",
"Identity and access management.",
"Cloud networking.",
"Storage security.",
"Cloud monitoring."],
"Compare IaaS, PaaS and SaaS.",
"Identify common cloud misconfigurations.",
"Design a basic cloud security checklist."],

["CTF and Practical Investigation","Advanced",
"Apply your knowledge to security challenges.",
["Linux challenges.",
"Web challenges.",
"Cryptography.",
"Forensics.",
"Network challenges.",
"Report writing."],
"Solve an authorized beginner CTF challenge.",
"Document your methodology.",
"Explain the vulnerability and remediation."],

["Red Hat Enterprise Linux Administration","Intermediate",
"Administer RHEL systems securely using package, service, network, firewall and SELinux controls.",
["dnf and rpm package management.","systemd and journalctl.","Users, groups and sudo.","File permissions and ACLs.","firewalld zones and services.","SELinux modes, contexts and troubleshooting.","nmcli networking and system inspection."],
"Explain how RHEL services and security controls are managed.",
"Inspect a service, review its journal and verify SELinux/firewalld status in your own VM.",
"Produce a short RHEL administration checklist with evidence."],

["Active Directory and Windows Enterprise Security","Advanced",
"Understand centralised identity, domain services, group policy and Windows security monitoring.",
["Active Directory Domain Services and domain controllers.","Users, groups and organisational units.","Kerberos authentication and NTLM considerations.","Group Policy and security baselines.","Windows Event Logs and account auditing.","Least privilege and privileged access."],
"Explain how a domain user authenticates and receives policy.",
"Build a diagram of a fictional domain and identify three controls for protecting privileged accounts.",
"Write a Windows enterprise identity security review."],

["Governance, Risk and Compliance (GRC)","Advanced",
"Connect cybersecurity controls to business risk, governance, policy and audit evidence.",
["Governance roles and accountability.","Risk identification, likelihood and impact.","Risk treatment and acceptance.","Policies, standards and procedures.","Control mapping and audit evidence.","NIST CSF, ISO 27001 concepts and compliance scope."],
"Distinguish a threat, vulnerability, risk, control and compliance requirement.",
"Create a five-row risk register for a fictional organisation and map each risk to a control.",
"Prepare a concise GRC assessment with assumptions and evidence gaps."]
],

network: [

["Introduction to Computer Networks","Foundation",
"Understand how computer networks operate.",
["LAN and WAN.",
"Network devices.",
"Network topologies.",
"Client-server architecture.",
"Network media."],
"Draw a basic home network.",
"Explain the difference between a router and switch.",
"Identify network components."],

["OSI Reference Model","Foundation",
"Understand the seven networking layers.",
["Physical.",
"Data Link.",
"Network.",
"Transport.",
"Session.",
"Presentation.",
"Application."],
"Explain all seven layers.",
"Map common protocols to their layers.",
"Create an OSI reference chart."],

["TCP/IP Protocol Suite","Beginner",
"Understand how network communication works.",
["IP.",
"TCP.",
"UDP.",
"ICMP.",
"ARP.",
"Encapsulation."],
"Compare TCP and UDP.",
"Explain encapsulation.",
"Analyze a sample packet."],

["IPv4 Addressing","Beginner",
"Master IPv4 addressing fundamentals.",
["Binary numbers.",
"Network IDs.",
"Host IDs.",
"Subnet masks.",
"Private and public addresses.",
"Loopback."],
"Convert an IPv4 address to binary.",
"Identify private IPv4 ranges.",
"Classify network addresses."],

["Subnetting","Intermediate",
"Divide networks into smaller networks.",
["CIDR notation.",
"Subnet masks.",
"Network addresses.",
"Broadcast addresses.",
"Usable hosts.",
"VLSM."],
"Calculate a /24 subnet.",
"Calculate a /26 subnet.",
"Design a small office network."],

["Routing and Switching","Intermediate",
"Understand how packets move through networks.",
["Switching.",
"MAC addresses.",
"Routing tables.",
"Default gateways.",
"Static routing.",
"Dynamic routing."],
"Explain packet forwarding.",
"Inspect your routing table.",
"Draw a routed network."],

["DNS and DHCP","Intermediate",
"Understand two essential network services.",
["DNS resolution.",
"A records.",
"AAAA records.",
"MX records.",
"DHCP leases.",
"DHCP reservations."],
"Use dig to inspect DNS.",
"Explain DHCP address allocation.",
"Document a DNS lookup."],

["Network Services and Ports","Intermediate",
"Learn common network services.",
["HTTP and HTTPS.",
"SSH.",
"FTP and SFTP.",
"SMTP.",
"DNS.",
"RDP."],
"Identify common service ports.",
"Inspect listening ports.",
"Explain secure alternatives to insecure protocols."],

["Wireless Networking","Intermediate",
"Understand wireless communication and security.",
["Wi-Fi standards.",
"SSID and BSSID.",
"WPA2 and WPA3.",
"Authentication.",
"Wireless interference.",
"Guest networks."],
"Explain WPA2 versus WPA3.",
"Design a secure wireless network.",
"Identify wireless security risks."],

["Firewalls and Network Security","Advanced",
"Protect network infrastructure.",
["Packet filtering.",
"Stateful inspection.",
"Access control lists.",
"Network segmentation.",
"NAT.",
"VPN."],
"Explain firewall rules.",
"Design a basic network segmentation plan.",
"Document a firewall policy."],

["Network Monitoring","Advanced",
"Monitor network availability and performance.",
["SNMP.",
"Syslog.",
"NetFlow.",
"Packet capture.",
"Latency.",
"Bandwidth."],
"Analyze a sample network capture.",
"Explain latency and packet loss.",
"Write a network monitoring report."],

["Network Troubleshooting","Advanced",
"Develop systematic troubleshooting skills.",
["Connectivity testing.",
"DNS troubleshooting.",
"Routing problems.",
"Packet loss.",
"MTU issues.",
"Diagnostic methodology."],
"Investigate a simulated DNS failure.",
"Use ping, traceroute and dig.",
"Write a troubleshooting report."]
],

programming: [

["Introduction to Programming","Foundation",
"Understand programming concepts.",
["Algorithms.",
"Variables.",
"Data types.",
"Operators.",
"Input and output.",
"Control flow."],
"Write an algorithm for a simple calculator.",
"Explain variables and data types.",
"Create a flowchart."],

["Python Fundamentals","Beginner",
"Start programming with Python.",
["Variables.",
"Strings and numbers.",
"Lists and dictionaries.",
"Conditions.",
"Loops.",
"Functions."],
"Build a number guessing game.",
"Write a function that calculates averages.",
"Create a small command-line application."],

["Python Intermediate","Intermediate",
"Develop more powerful Python programs.",
["Modules.",
"File handling.",
"Exception handling.",
"Classes.",
"Object-oriented programming.",
"Virtual environments."],
"Build a file organizer.",
"Create a reusable Python module.",
"Handle errors properly."],

["Python for Cybersecurity","Intermediate",
"Use Python for security automation.",
["Sockets.",
"Requests.",
"Regular expressions.",
"Log parsing.",
"JSON.",
"Automation."],
"Build a log analysis script.",
"Parse sample security events.",
"Create a basic defensive automation tool."],

["HTML5","Beginner",
"Build the structure of websites.",
["HTML elements.",
"Semantic HTML.",
"Forms.",
"Links.",
"Images.",
"Accessibility."],
"Build a personal portfolio webpage.",
"Create a registration form.",
"Use semantic HTML."],

["CSS3","Beginner",
"Style professional websites.",
["Selectors.",
"Box model.",
"Flexbox.",
"Grid.",
"Responsive design.",
"Animations."],
"Build a responsive landing page.",
"Create a navigation menu.",
"Design mobile and desktop layouts."],

["JavaScript Fundamentals","Beginner",
"Make websites interactive.",
["Variables.",
"Functions.",
"Arrays.",
"Objects.",
"DOM manipulation.",
"Events."],
"Create an interactive calculator.",
"Validate a form.",
"Build a simple quiz."],

["JavaScript Advanced","Intermediate",
"Understand modern JavaScript.",
["ES6 modules.",
"Promises.",
"Async and await.",
"Fetch API.",
"Local storage.",
"Error handling."],
"Build an API-powered application.",
"Store user preferences.",
"Handle asynchronous errors."],

["C Programming","Intermediate",
"Learn systems-level programming.",
["Data types.",
"Pointers.",
"Arrays.",
"Functions.",
"Structures.",
"Memory management."],
"Build a basic calculator in C.",
"Understand pointers.",
"Explain memory allocation."],

["C++ Programming","Intermediate",
"Learn object-oriented and systems programming.",
["Classes.",
"Objects.",
"Inheritance.",
"Polymorphism.",
"Templates.",
"STL."],
"Build a student management program.",
"Use classes and objects.",
"Implement a basic data structure."],

["Java Programming","Intermediate",
"Develop applications using Java.",
["Java syntax.",
"Classes.",
"Interfaces.",
"Collections.",
"Exception handling.",
"JVM."],
"Build a simple banking simulation.",
"Use Java collections.",
"Explain the JVM."],

["SQL and Databases","Intermediate",
"Store, query and manage data.",
["Relational databases.",
"SELECT.",
"INSERT.",
"UPDATE.",
"DELETE.",
"JOIN.",
"Database design."],
"Create a student database.",
"Write SQL queries.",
"Explain primary and foreign keys."],

["Git and GitHub","Intermediate",
"Manage professional software projects.",
["Repositories.",
"Commits.",
"Branches.",
"Merge conflicts.",
"Pull requests.",
"Documentation."],
"Create a repository.",
"Write a professional README.",
"Push a project to GitHub."],

["React Development","Advanced",
"Build modern component-based interfaces.",
["Components.",
"Props.",
"State.",
"Hooks.",
"Routing.",
"API integration."],
"Build a React dashboard.",
"Create reusable components.",
"Connect to an API."],

["Node.js and Backend Development","Advanced",
"Develop server-side applications.",
["Node.js.",
"Express.",
"REST APIs.",
"Middleware.",
"Authentication.",
"Environment variables."],
"Create a REST API.",
"Implement input validation.",
"Build a basic backend service."],

["Full-Stack Development","Advanced",
"Combine frontend, backend and databases.",
["Application architecture.",
"Frontend integration.",
"Backend services.",
"Database connections.",
"Authentication.",
"Deployment."],
"Build a complete task management application.",
"Connect frontend and backend.",
"Deploy a working application."],

["Software Engineering and Testing","Advanced",
"Develop reliable professional software.",
["Software development lifecycle.",
"Requirements.",
"Architecture.",
"Unit testing.",
"Integration testing.",
"Debugging.",
"CI/CD."],
"Write software requirements.",
"Create automated tests.",
"Document a release process."],

["Application Security","Advanced",
"Build secure software.",
["Input validation.",
"Authentication.",
"Authorization.",
"Secure sessions.",
"Dependency management.",
"OWASP Top 10.",
"Secure coding."],
"Identify insecure input handling.",
"Implement server-side validation.",
"Review an application security checklist."]
]

};


/* ======================================================
   PERSISTENT LEARNING DATA
====================================================== */

const accountId = window.__academyUser?.id;
if (!accountId) throw new Error("Sign in is required to load Academy progress.");
let deviceId = localStorage.getItem("ap_academy_device_id");
if (!deviceId) { deviceId = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())+Math.random().toString(16).slice(2)); localStorage.setItem("ap_academy_device_id", deviceId); }
const STORAGE_KEY = "ap_academy_v2_" + accountId + "_" + deviceId;

function loadData() {

    try {

        return JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {
            completed: [],
            xp: 0,
            quizAwards: [],
            quizScores: {}
        };

    } catch {

        return {
            completed: [],
            xp: 0,
            quizAwards: [],
            quizScores: {}
        };

    }

}

let data = loadData();

function saveData() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );

    refreshDashboard();

}


/* ======================================================
   NAVIGATION
====================================================== */

function showPage(page) {

    document.querySelectorAll(".page").forEach(el => {
        el.classList.remove("active");
    });

    document.getElementById("lessonView")
        .classList.remove("active");

    document.getElementById(page)
        .classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {

        btn.classList.toggle(
            "active",
            btn.dataset.page === page
        );

    });

    window.scrollTo(0,0);

}

document.querySelectorAll(".nav-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        showPage(btn.dataset.page);

    });

});


/* ======================================================
   CURRICULUM RENDERING
====================================================== */

const academyNames = {
    cyber: "Cybersecurity",
    network: "Networking",
    programming: "Programming"
};

function renderLessons(academy) {

    const container = document.getElementById(
        academy + "Lessons"
    );

    const search = document.getElementById(
        academy + "Search"
    ).value.toLowerCase();

    const level = document.getElementById(
        academy + "Level"
    ).value;

    container.innerHTML = "";

    curriculum[academy]
        .forEach((lesson,index) => {

        const [title,difficulty,description] = lesson;

        const id = academy + "-" + index;

        const done = data.completed.includes(id);

        const matchesSearch =
            (title + description + difficulty)
                .toLowerCase()
                .includes(search);

        const matchesLevel =
            level === "all" || level === difficulty;

        if (!matchesSearch || !matchesLevel) return;

        const card = document.createElement("article");

        card.className =
            "lesson-card" + (done ? " completed" : "");

        card.innerHTML = `

            <span class="badge">${difficulty}</span>

            <h3>${escapeHTML(title)}</h3>

            <p>${escapeHTML(description)}</p>

            <p>
                ${done ? "✓ Completed" : "📖 Not completed"}
            </p>

            <button>
                ${done ? "Review Lesson" : "Open Lesson"}
            </button>

        `;

        card.querySelector("button").addEventListener(
            "click",
            () => openLesson(academy,index)
        );

        container.appendChild(card);

    });

}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    })[char]);

}

["cyber","network","programming"].forEach(academy => {

    document.getElementById(academy + "Search")
        .addEventListener("input", () => renderLessons(academy));

    document.getElementById(academy + "Level")
        .addEventListener("change", () => renderLessons(academy));

});


/* ======================================================
   LESSON VIEW
====================================================== */

function openLesson(academy,index) {

    const lesson = curriculum[academy][index];

    const [title,level,description,topics,objective,task] = lesson;

    const id = academy + "-" + index;

    const done = data.completed.includes(id);

    document.querySelectorAll(".page").forEach(el => {
        el.classList.remove("active");
    });

    const view = document.getElementById("lessonView");

    view.classList.add("active");

    const topicHTML = topics.map(topic =>
        `<li>${escapeHTML(topic)}</li>`
    ).join("");

    document.getElementById("lessonContent").innerHTML = `

        <span class="badge">${escapeHTML(level)}</span>

        <h1>${escapeHTML(title)}</h1>

        <p class="muted">${escapeHTML(academyNames[academy])}</p>

        <div class="lesson-body">

            <h3>Lesson Overview</h3>

            <p>${escapeHTML(description)}</p>

            <h3>Topics to Master</h3>

            <ul>${topicHTML}</ul>

            <h3>Learning Objective</h3>

            <p>${escapeHTML(objective)}</p>

            <h3>Practical Assignment</h3>

            <div class="quiz-question">

                <p>${escapeHTML(task)}</p>

                <p>
                    Complete this practical assignment
                    in your own learning environment.
                </p>

            </div>

            <h3>Knowledge Check</h3>

            <div id="quizArea"></div>

            <div class="quiz-question">

                <h3>Your Study Notes</h3>

                <textarea id="lessonNotes"
                    rows="6"
                    placeholder="Write your notes here..."></textarea>

                <button onclick="saveNotes('${id}')">
                    Save Notes
                </button>

            </div>

            <button class="complete-btn"
                onclick="completeLesson('${id}')"
                ${done ? "disabled" : ""}>

                ${done ? "✓ Lesson Completed" : "Mark Lesson Complete"}

            </button>

        </div>

    `;

    renderQuiz(academy,index);

    const notes = localStorage.getItem("ap_notes_" + accountId + "_" + id);

    if(notes) {
        document.getElementById("lessonNotes").value = notes;
    }

    window.scrollTo(0,0);

}

function closeLesson() {

    document.getElementById("lessonView")
        .classList.remove("active");

    showPage("dashboard");

}

function saveNotes(id) {

    const notes = document.getElementById("lessonNotes").value;

    localStorage.setItem("ap_notes_" + accountId + "_" + id,notes);

    alert("Your lesson notes have been saved.");

}


/* ======================================================
   QUIZ SYSTEM
====================================================== */

const questions = {

    cyber: {
        0: [
            {
                q:"What does the CIA triad represent?",
                options:[
                    "Confidentiality, Integrity and Availability",
                    "Computers, Internet and Applications",
                    "Control, Inspection and Access"
                ],
                answer:0
            }
        ],

        2: [
            {
                q:"Which command displays your current directory?",
                options:["pwd","mkdir","chmod"],
                answer:0
            }
        ],

        6: [
            {
                q:"What is Nmap primarily used for?",
                options:[
                    "Network discovery and security auditing",
                    "Photo editing",
                    "Word processing"
                ],
                answer:0
            }
        ]
    },

    network: {
        0: [
            {
                q:"What does LAN stand for?",
                options:[
                    "Local Area Network",
                    "Large Access Node",
                    "Logical Application Network"
                ],
                answer:0
            }
        ],

        1: [
            {
                q:"How many layers does the OSI model have?",
                options:["4","5","7"],
                answer:2
            }
        ],

        4: [
            {
                q:"What does CIDR notation represent?",
                options:[
                    "Network prefix length",
                    "Computer identification number",
                    "Cable transmission speed"
                ],
                answer:0
            }
        ]
    },

    programming: {
        0: [
            {
                q:"What is an algorithm?",
                options:[
                    "A sequence of steps to solve a problem",
                    "A computer monitor",
                    "A network cable"
                ],
                answer:0
            }
        ],

        1: [
            {
                q:"Which keyword defines a function in Python?",
                options:["function","def","func"],
                answer:1
            }
        ],

        11: [
            {
                q:"Which SQL command retrieves records?",
                options:["SELECT","DELETE","DROP"],
                answer:0
            }
        ]
    }

};

function renderQuiz(academy,index) {

    const area = document.getElementById("quizArea");

    const quiz = questions[academy]?.[index];

    if(!quiz) {

        area.innerHTML =
            "<p class='muted'>No quiz has been assigned to this lesson yet. Complete the practical assignment and review your learning objectives.</p>";

        return;

    }

    area.innerHTML = quiz.map((q,i) => `

        <div class="quiz-question">

            <strong>${escapeHTML(q.q)}</strong>

            ${q.options.map((option,j) => `

                <label>
                    <input type="radio"
                        name="quiz${i}"
                        value="${j}">
                    ${escapeHTML(option)}
                </label>

            `).join("")}

        </div>

    `).join("") + `

        <button onclick="submitQuiz('${academy}',${index})">
            Submit Quiz
        </button>

        <p id="quizResult"></p>

    `;

}

function submitQuiz(academy,index) {

    const quiz = questions[academy][index];

    let score = 0;

    quiz.forEach((q,i) => {

        const selected = document.querySelector(
            `input[name="quiz${i}"]:checked`
        );

        if(selected && Number(selected.value) === q.answer) {
            score++;
        }

    });

    const percent = Math.round(score / quiz.length * 100);

    const key = academy + "-" + index;

    data.quizScores[key] = Math.max(
        data.quizScores[key] || 0,
        percent
    );

    if(percent === 100 && !data.quizAwards.includes(key)) {

        data.quizAwards.push(key);

        data.xp += 25;

    }

    saveData();

    document.getElementById("quizResult").textContent =
        `Your score: ${score}/${quiz.length} (${percent}%). ` +
        (percent === 100 ? "Excellent! +25 XP." : "Review the lesson and try again.");

}


/* ======================================================
   COMPLETION AND XP
====================================================== */

function completeLesson(id) {

    if(data.completed.includes(id)) return;

    data.completed.push(id);

    data.xp += 50;

    saveData();

    alert("Congratulations! Lesson completed. You earned 50 XP.");

    const [academy] = id.split("-");

    renderLessons(academy);

    openLesson(academy,Number(id.split("-")[1]));

}


/* ======================================================
   DASHBOARD
====================================================== */

function refreshDashboard() {

    document.getElementById("xpDisplay").textContent =
        data.xp + " XP";

    document.getElementById("xpStat").textContent =
        data.xp;

    document.getElementById("levelDisplay").textContent =
        "Level " + (Math.floor(data.xp / 250) + 1);

    document.getElementById("completedDisplay").textContent =
        data.completed.length;

    const achievementCount = getAchievements()
        .filter(a => a.unlocked).length;

    document.getElementById("achievementDisplay")
        .textContent = achievementCount;

    ["cyber","network","programming"].forEach(academy => {

        const total = curriculum[academy].length;

        const done = data.completed.filter(id =>
            id.startsWith(academy + "-")
        ).length;

        const percent = Math.round(done / total * 100);

        document.getElementById(academy + "Progress")
            .style.width = percent + "%";

        document.getElementById(academy + "Percent")
            .textContent = percent + "% completed";

        renderLessons(academy);

    });

    renderAchievements();

}


/* ======================================================
   ACHIEVEMENTS
====================================================== */

function getAchievements() {

    return [

        {
            name:"First Steps",
            icon:"🚀",
            description:"Complete your first lesson.",
            unlocked:data.completed.length >= 1
        },

        {
            name:"Dedicated Learner",
            icon:"📚",
            description:"Complete 5 lessons.",
            unlocked:data.completed.length >= 5
        },

        {
            name:"Knowledge Seeker",
            icon:"🧠",
            description:"Complete 10 lessons.",
            unlocked:data.completed.length >= 10
        },

        {
            name:"Cyber Defender",
            icon:"🛡️",
            description:"Complete 5 cybersecurity lessons.",
            unlocked:data.completed.filter(id =>
                id.startsWith("cyber-")
            ).length >= 5
        },

        {
            name:"Network Specialist",
            icon:"🌐",
            description:"Complete 5 networking lessons.",
            unlocked:data.completed.filter(id =>
                id.startsWith("network-")
            ).length >= 5
        },

        {
            name:"Code Architect",
            icon:"💻",
            description:"Complete 5 programming lessons.",
            unlocked:data.completed.filter(id =>
                id.startsWith("programming-")
            ).length >= 5
        },

        {
            name:"Quiz Master",
            icon:"🏆",
            description:"Earn 3 perfect quiz scores.",
            unlocked:data.quizAwards.length >= 3
        },

        {
            name:"Academy Champion",
            icon:"👑",
            description:"Complete 30 lessons.",
            unlocked:data.completed.length >= 30
        }

    ];

}

function renderAchievements() {

    const grid = document.getElementById("achievementGrid");

    grid.innerHTML = "";

    getAchievements().forEach(achievement => {

        const item = document.createElement("div");

        item.className = "achievement" +
            (achievement.unlocked ? "" : " locked");

        item.innerHTML = `

            <span>${achievement.icon}</span>

            <h3>${achievement.name}</h3>

            <p>${achievement.description}</p>

            <small>
                ${achievement.unlocked ? "UNLOCKED" : "LOCKED"}
            </small>

        `;

        grid.appendChild(item);

    });

}


/* ======================================================
   FOURTEEN-DAY STUDY CYCLE
====================================================== */

const studyDays = [

    ["Day 1","Cybersecurity"],
    ["Day 2","Networking"],
    ["Day 3","Python"],
    ["Day 4","Cybersecurity"],
    ["Day 5","Networking"],
    ["Day 6","Web Development"],
    ["Day 7","Practical Review"],
    ["Day 8","Cybersecurity"],
    ["Day 9","Networking"],
    ["Day 10","Programming"],
    ["Day 11","Cybersecurity"],
    ["Day 12","Programming"],
    ["Day 13","CTF / Projects"],
    ["Day 14","Assessment"]

];

document.getElementById("studySchedule").innerHTML =
    studyDays.map(day => `

        <div class="schedule-day">

            <strong>${day[0]}</strong>

            <p>${day[1]}</p>

        </div>

    `).join("");


/* ======================================================
   START APPLICATION
====================================================== */

refreshDashboard();

console.log("Apostle Praise Academy loaded successfully.");

