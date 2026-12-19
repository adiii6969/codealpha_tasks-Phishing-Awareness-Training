"use strict";

const FLAGS = {
  sender: {
    title: "Lookalike sender domain",
    text: "The display name says SecureBank, but the address ends in securebank-alerts.co, which is not the bank's real domain. Always check the actual email address, not just the display name."
  },
  urgency: {
    title: "Urgency and threats",
    text: "Phrases like 'URGENT' and 'suspended in 24 hours' pressure you to act without thinking. Real organizations rarely threaten you this way over email."
  },
  greeting: {
    title: "Generic greeting",
    text: "'Dear Customer' suggests a mass mailing. Companies that hold your account usually address you by name (though spear phishing can include your name too)."
  },
  grammar: {
    title: "Spelling and grammar mistakes",
    text: "Awkward phrasing and typos ('immediatly', 'account get closed') are common in scam emails. Professional communications are normally proofread."
  },
  link: {
    title: "Suspicious link",
    text: "The button text looks harmless, but the real destination is a lookalike domain with a login page. Hover over links (or long-press on mobile) to preview the URL before clicking."
  },
  attachment: {
    title: "Unexpected attachment",
    text: "Banks don't send statements as .zip files out of the blue. Attachments such as .zip, .exe, .html or macro-enabled Office files (.docm, .xlsm) can install malware."
  }
};

const TACTICS = [
  { icon: "👮", name: "Authority", how: "Pretends to be a boss, bank, police or government official so you obey without question.",
    example: "\"This is the CEO. Wire the payment now and don't tell anyone.\"",
    defense: "Verify through a known, separate channel." },
  { icon: "⏰", name: "Urgency", how: "Creates a ticking clock so you skip your usual checks.",
    example: "\"Your account closes in 1 hour!\"",
    defense: "Slow down. Urgency is the biggest red flag." },
  { icon: "😨", name: "Fear", how: "Threatens loss, arrest, or account blocking to trigger panic.",
    example: "\"Illegal activity detected on your SIM. Press 1 now.\"",
    defense: "Hang up and contact the organization yourself." },
  { icon: "🤑", name: "Greed", how: "Promises prizes, refunds or easy money.",
    example: "\"You won ₹25 lakh! Pay a small fee to claim.\"",
    defense: "Real prizes never ask you to pay first." },
  { icon: "🧐", name: "Curiosity", how: "Teases juicy content so you click or open files.",
    example: "\"Is this you in this video?\" / \"Salary_List_2026.xlsx\"",
    defense: "Don't open unexpected links or files." },
  { icon: "🤝", name: "Trust and Familiarity", how: "Impersonates a colleague, friend or familiar brand, often using a hijacked account.",
    example: "\"Hi, it's Rahul from accounts. Can you check this file?\"",
    defense: "Confirm unusual requests by calling the person." },
  { icon: "🎭", name: "Pretexting", how: "Invents a believable story or identity to extract information step by step.",
    example: "A caller posing as IT support asks for your login 'to fix a ticket'.",
    defense: "IT will never ask for your password." },
  { icon: "🪤", name: "Baiting", how: "Leaves something tempting, such as a free USB drive or free software download, that carries malware.",
    example: "A USB labeled 'Payroll 2026' dropped in the office car park.",
    defense: "Never plug in unknown devices." }
];

const EXAMPLES = [
  { year: "2013–2015", title: "The Fake Vendor Invoices (Google and Facebook)",
    what: "A scammer posed as a major Asian hardware supplier and sent convincing invoices, emails and contracts. Employees at Google and Facebook paid them, sending over $100 million in total. The companies later said most of the money was recovered, and the attacker was convicted in the US.",
    flags: ["Fake vendor identity", "Changed bank account details", "Forged invoices and contracts"],
    lesson: "Always verify payment or bank-detail changes with a known contact, using a separate channel." },
  { year: "2016", title: "The Podesta Email Hack",
    what: "John Podesta, chairman of a US presidential campaign, received an email disguised as a Google security alert telling him to change his password. The link led to a fake login page. His emails were later leaked publicly.",
    flags: ["Fake 'security alert'", "Shortened link hiding the destination", "Credential-harvesting login page"],
    lesson: "Even experts get targeted. Go to the real site directly and use multi-factor authentication." },
  { year: "2011", title: "RSA Security Breach",
    what: "Small groups of employees at the security company RSA received a phishing email titled '2011 Recruitment plan' with an Excel attachment that exploited a software vulnerability. This was the entry point into the network.",
    flags: ["Tempting subject line", "Malicious attachment", "Targeted at specific staff"],
    lesson: "A single click by a single employee can compromise a security company. Be careful with attachments." },
  { year: "2020", title: "Twitter Account Takeover (Vishing)",
    what: "Attackers phoned Twitter employees pretending to be internal IT staff and tricked them into entering credentials on a fake page. They accessed internal tools and hijacked high-profile accounts to run a Bitcoin scam.",
    flags: ["Phone-based impersonation", "Fake internal login page", "Abuse of employee trust"],
    lesson: "Social engineering isn't only email. Verify callers, even when they sound internal." },
  { year: "Ongoing", title: "India: KYC, Parcel and UPI Scams (common pattern)",
    what: "Victims get SMS or WhatsApp messages such as 'Your bank account will be blocked today, update KYC' or 'Pay ₹2 to redeliver your parcel', with links to fake sites. In UPI scams, fraudsters send a 'collect request' and say you must enter your PIN to receive money.",
    flags: ["Threat of blocking", "Fake link in SMS", "Asking for PIN or OTP"],
    lesson: "You never need to enter your UPI PIN to receive money. Report fraud at 1930 or cybercrime.gov.in." }
];

const QUIZ = [
  { q: "An email from 'IT Helpdesk' says you must confirm your password within 1 hour or lose access. What should you do?",
    options: ["Reply with your password", "Click the link and log in quickly", "Don't click. Contact IT through an official channel you already know", "Forward it to colleagues so they can confirm"],
    answer: 2, explain: "IT teams never ask for passwords by email. Verify through a trusted, separate channel." },
  { q: "Which URL most likely belongs to Microsoft's real support site?",
    options: ["support.microsoft.com", "microsoft.com.account-verify.net", "micr0soft-support.xyz", "support-microsoft.com-login.top"],
    answer: 0, explain: "Read the domain right to left before the first '/'. In the other options the real domain is something else (account-verify.net, etc.)." },
  { q: "The browser shows a padlock (HTTPS). What does this guarantee?",
    options: ["The website is legitimate", "The connection is encrypted, but the site could still be malicious", "The site has no malware", "The owner has been verified by the government"],
    answer: 1, explain: "Many phishing sites use HTTPS too. The padlock only means the connection is encrypted." },
  { q: "A caller says they're from your bank and asks for the OTP 'to cancel a suspicious transaction'. This is:",
    options: ["Normal fraud prevention", "Vishing. Hang up and call the number on your card", "Smishing", "A system test"],
    answer: 1, explain: "Banks never ask for OTPs, PINs or CVVs over the phone." },
  { q: "How does spear phishing differ from regular phishing?",
    options: ["It's sent only by SMS", "It targets specific people using personal details", "It never contains links", "It only affects companies"],
    answer: 1, explain: "Spear phishing is tailored, using your name, job, colleagues or recent activity to look convincing." },
  { q: "Which is NOT a psychological trigger commonly used by attackers?",
    options: ["Urgency", "Authority", "Curiosity", "Giving you time to verify the request"],
    answer: 3, explain: "Attackers want you to act fast. Time to verify is what they avoid." },
  { q: "You find a sticker with a QR code on a parking meter asking you to pay. What's the risk?",
    options: ["None, QR codes are always safe", "Quishing: the QR may lead to a fake payment page", "Only your camera is at risk", "It will drain the phone battery"],
    answer: 1, explain: "Attackers paste fake QR codes over real ones. Use the official app or check the URL before paying." },
  { q: "Which single measure best protects your account even if your password is stolen?",
    options: ["A longer username", "Multi-factor authentication (MFA)", "Changing your password daily", "Using incognito mode"],
    answer: 1, explain: "MFA (ideally an authenticator app or security key) blocks logins that use only a stolen password." },
  { q: "You entered your password on a page you now suspect is fake. What's the first thing to do?",
    options: ["Ignore it", "Delete the email and hope", "Change the password on the real site, enable MFA and report it", "Restart your computer"],
    answer: 2, explain: "Act fast: change the password (and any reused ones), enable MFA, and report the incident." },
  { q: "Which unexpected attachment is the most dangerous?",
    options: ["holiday.jpg", "Invoice_March.docm (macro-enabled Word file)", "readme.txt", "logo.png"],
    answer: 1, explain: "Macro-enabled Office files (.docm, .xlsm) can run malicious code. Never enable macros from unknown senders." }
];

const PHISH_OR_LEGIT = [
  { q: "Phishing or Legitimate?", context: "SMS: \"Dear customer, your bank account will be blocked today. Update your PAN now: http://bank-kyc-update.top/login\"",
    options: ["Phishing", "Legitimate"], answer: 0, fixed: true,
    explain: "Threat of blocking, a suspicious .top domain and a request for personal data. Classic KYC phishing." },
  { q: "Phishing or Legitimate?", context: "You just tried to log in to your own account and received an SMS: \"Your verification code is 482913. Never share this code with anyone.\"",
    options: ["Phishing", "Legitimate"], answer: 1, fixed: true,
    explain: "You initiated the login and the message asks for nothing. Just never share the code with anyone." },
  { q: "Phishing or Legitimate?", context: "Email: \"Congratulations! You've won ₹25,00,000 in our lucky draw. Pay ₹4,999 processing fee to claim your prize.\"",
    options: ["Phishing", "Legitimate"], answer: 0, fixed: true,
    explain: "Advance-fee scam. Real prizes don't require you to pay first, and you can't win a draw you never entered." },
  { q: "Phishing or Legitimate?", context: "SMS: \"Your parcel couldn't be delivered. Pay ₹2 redelivery fee: http://track-parcel-india.click/pay\"",
    options: ["Phishing", "Legitimate"], answer: 0, fixed: true,
    explain: "Small-fee parcel scams steal card details. Check the courier's official app or website instead." },
  { q: "Phishing or Legitimate?", context: "A calendar invite arrives in your work calendar from a colleague you're meeting tomorrow. The details match your discussion and the link is the usual company meeting tool.",
    options: ["Phishing", "Legitimate"], answer: 1, fixed: true,
    explain: "Expected, consistent with context, and uses the normal tool. Still, hover over links if anything feels off." },
  { q: "Phishing or Legitimate?", context: "WhatsApp from an unknown number with your boss's photo: \"I'm in a meeting. Buy 5 gift cards of ₹5,000 and send me the codes. Will reimburse.\"",
    options: ["Phishing", "Legitimate"], answer: 0, fixed: true,
    explain: "Impersonation plus urgency and an untraceable payment method (gift cards). Call your boss on their known number." }
];

const CHECKLIST = [
  "I check the sender's real address and hover over links before clicking.",
  "I never share OTPs, PINs, CVV or passwords, no matter who asks.",
  "I type website addresses myself or use bookmarks and official apps.",
  "I use a unique, strong password for every account (with a password manager).",
  "I have multi-factor authentication turned on for email, banking and social media.",
  "I keep my OS, browser and antivirus updated.",
  "I don't open unexpected attachments or enable macros.",
  "I verify urgent money or data requests by calling the person on a known number.",
  "I report suspicious messages instead of just deleting them.",
  "I think before I click: if it creates urgency or fear, I pause."
];