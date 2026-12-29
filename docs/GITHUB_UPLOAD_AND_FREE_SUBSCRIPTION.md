# GitHub pe upload + Free subscription — sach wala guide (Hinglish)

Pehle ek important sach, taaki tum galat ummeed me time waste na karo:

> **Sirf GitHub pe project daalne se ChatGPT Plus free nahi milta.**
> Koi bhi reel/video jo ye bole, woh aadha sach bol raha hai.
> Neeche woh asli raste hain jinse students ko sach me free subscription
> milta hai, aur ye project unme kaise kaam aayega.

---

## Part 1 — Project ko GitHub pe daalo (10 minute)

### Tarika A: Website se (sabse easy, phone/laptop dono chalega)

1. [github.com](https://github.com) pe account banao / login karo.
2. Upar right me **+ → New repository** dabao.
3. Repository name: `studyspark` · **Public** select karo · **Create repository**.
4. Agli screen pe **"uploading an existing file"** link dabao.
5. Is folder ki **saari files aur folders** drag-drop karo
   (`index.html`, `css`, `js`, `tests`, `docs`, `README.md`, `AGENTS.md`,
   `LICENSE`, `.gitignore`, `package.json`).
6. Neeche **Commit changes** dabao. Ho gaya — repo live hai. 🎉

### Tarika B: Git commands se (commit history ke saath — zyada professional)

Laptop pe terminal me, is folder ke andar:

```bash
git init
git add index.html css js
git commit -m "feat: StudySpark core planner with spaced repetition"
git add tests package.json
git commit -m "test: unit tests for planner engine"
git add README.md AGENTS.md LICENSE .gitignore docs
git commit -m "docs: README, AGENTS.md, viva notes and upload guide"
git branch -M main
git remote add origin https://github.com/TUMHARA-USERNAME/studyspark.git
git push -u origin main
```

> 3 alag commits = repo me asli **commit history** dikhegi. Kuch
> challenges (jaise GeeksforGeeks × OpenAI) me ye specifically manga
> jata hai: *public repo + commit history + AGENTS.md + live demo URL* —
> is project me chaaro ready hain.

### Live demo URL banao (GitHub Pages — free)

1. Repo kholo → **Settings → Pages**.
2. Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → **Save**.
3. 1–2 minute me demo live hoga:
   `https://TUMHARA-USERNAME.github.io/studyspark/`
4. Ye link README ke "Live demo" wali line me daal do.

---

## Part 2 — Free subscription ke asli raste (Dec 2026 ki sthiti)

### 1. GeeksforGeeks × OpenAI "Build with Codex" — 1 month ChatGPT Plus free
- Yehi woh offer hai jiske baare me reels banti hain.
- **Lekin eligibility:** working tech professionals jinke paas **1+ saal ka
  full-time experience** hai. Invite-only hai, 50,000 seats.
- Process: official GeeksforGeeks page pe apply → approval email →
  90-minute live session attend karo → promotional link se ChatGPT Plus
  ka 1 month free claim karo (payment method/UPI verification lagega,
  uske baad auto-renew hoga — time pe cancel karna).
- Session ke baad month-long challenge bhi hai (₹6,00,000 prize pool),
  jisme submit karna hota hai: **public GitHub repo with commit history
  + AGENTS.md + live URL / runnable release**. Ye StudySpark project
  exactly usi format me ready hai — agar tum eligible ho ya aage kabhi
  aisa challenge aaye, to ye repo seedha submit ho sakta hai.
- ⚠️ Agar tum abhi college student ho aur 1 saal ka job experience nahi
  hai, to is offer ke liye apply karne se approval milna mushkil hai.
  Jhoothi details mat bharna.

### 2. GitHub Student Developer Pack — students ke liye sabse best free pack
- Verified students ko **GitHub Pro + Copilot Student free** milta hai,
  saath me JetBrains, Azure credit, domains jaise 80+ offers.
- Apply: GitHub → Settings → **Education benefits** → Start an application.
- Proof: college ID (current date/validity ke saath), college email
  (.ac.in / .edu.in ho to best), ya bonafide certificate.
- Copilot se tumhe coding me AI help milegi — ChatGPT Plus nahi, lekin
  coding ke liye ye usse zyada kaam ka hai.
- Ye project tumhare GitHub profile ko strong banayega, jo pack ke baad
  bhi kaam aayega.

### 3. Google AI Plus — Indian college students ko 1 saal free (31 Dec 2026 tak!)
- 18+ college/university students ke liye **1 saal Google AI Plus free**
  (Gemini ke zyada limits + 400 GB storage). India me ye Plus hai, Pro nahi.
- **Last date: 31 December 2026** — matlab abhi sirf kuch din bache hain!
  Verification (SheerID) me time lag sakta hai, isliye aaj hi shuru karo.
- Claim: `one.google.com/ai-student` → personal Gmail se login →
  SheerID se student verification → payment method add karo
  (1 saal baad ₹399/month auto-charge hoga, pehle cancel kar dena).

### 4. ChatGPT ka student offer (ab band hai)
- OpenAI ne US college students ko 4 month ChatGPT Plus free diya tha,
  lekin claims **31 Oct 2026 ko band** ho gaye, aur woh sirf US colleges
  ke liye tha. India ke liye ChatGPT Go ka free saal bhi Jan 2026 me
  band ho chuka hai. Abhi ChatGPT Plus ka koi student discount open nahi hai.
- Koi website "free Plus code" bech rahi ho to woh scam hai — paisa mat do.

---

## Part 3 — Tumhe abhi kya karna chahiye (order me)

1. ✅ Aaj: Google AI Plus student offer claim karo (31 Dec deadline hai).
2. ✅ Aaj/kal: StudySpark ko GitHub pe public repo bana ke daalo +
   GitHub Pages se live demo on karo.
3. ✅ Is hafte: GitHub Student Developer Pack ke liye apply karo
   (college ID / bonafide ready rakho) → Copilot free milega.
4. ℹ️ GeeksforGeeks × OpenAI offer tabhi try karo jab eligibility
   (1+ saal working experience) sach me poori ho.

Project tumhara hai — viva me isse apne shabdon me samjhana hai, isliye
`docs/VIVA_AND_REPORT.md` ek baar dhyaan se padh lena.
