# codealpha_tasks-Phishing-Awareness-Training
# 🛡️ Phishing Awareness Training

An interactive, browser-based training module that teaches people how to recognize and avoid phishing attacks. Built as **Task 2** of the CodeAlpha Cyber Security Internship.

## 📌 Task Requirements Covered

| Requirement | Where it is in the module |
|---|---|
| Presentation or online module on phishing | Single-page interactive web module |
| Recognize phishing emails | Section 2: click-the-red-flags email inspector and checklist |
| Recognize fake websites | Section 3: URL anatomy guide, warning signs and URL Risk Analyzer |
| Social engineering tactics | Section 4: 8 tactics with examples and defenses |
| Best practices and tips | Section 6: interactive checklist, plus an "I already clicked, what now?" guide |
| Real-world examples | Section 5: 5 case studies |
| Interactive quizzes | Section 7: a 10-question quiz and a 6-scenario "Phish or Legit?" game |

## ✨ Features

- **Phishing basics:** 8 attack types (email, spear phishing, whaling, smishing, vishing, quishing, clone phishing, business email compromise)
- **Email inspector:** click the suspicious parts of a fake bank email to learn why each one is a red flag
- **URL Risk Analyzer:** paste a link and get a risk score with reasons (lookalike characters, raw IP, odd domain endings, link shorteners, and more)
- **Social engineering tactics:** authority, urgency, fear, greed, curiosity, trust, pretexting and baiting
- **Real-world case studies:** fake vendor invoices (Google and Facebook), the 2016 Podesta email hack, the 2011 RSA breach, the 2020 Twitter vishing attack, and common India KYC, parcel and UPI scams
- **Best-practices checklist** with a progress meter
- **Two scored quizzes** with instant feedback and explanations
- Responsive layout, automatic dark mode, and a reading-progress bar
- No backend, no frameworks and no external requests

## 🛠️ Tech Stack

- HTML5
- CSS3 (CSS variables, Grid, Flexbox)
- Vanilla JavaScript (ES6)

## 📁 Project Structure

```
task2-phishing-awareness/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── app.js

```

- `data.js` holds the content: email red flags, tactics, case studies, quiz questions and the checklist.
- `app.js` holds the behavior: email inspector, URL analyzer, checklist and the quiz engine.

## 🚀 Run Locally

**Option 1: Open directly**
Double-click `index.html`.

**Option 2: VS Code Live Server (recommended)**
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option 3: Python**
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## 🎓 Learning Outcomes

After completing the module, a learner can:

- Spot the common warning signs of a phishing email
- Read a URL correctly and identify lookalike or suspicious domains
- Recognize the psychological tricks used in social engineering
- Apply everyday habits that reduce risk (MFA, password managers, verifying through a second channel)
- Know what to do if they have already clicked a link or shared information

## ⚠️ Disclaimer

- This project is for **educational purposes only**.
- Company names, emails, URLs and phone messages in the exercises are fictional examples.
- Case-study summaries are based on publicly reported incidents. Please check the original sources before citing them.
- The URL Risk Analyzer is a simple teaching heuristic. It cannot prove that a site is safe or malicious, and it must not be used as a security tool.

## 🔮 Possible Improvements

- Add more quiz questions and randomize question order
- Add a certificate or score summary at the end
- Add multi-language support
- Save quiz scores in the browser
