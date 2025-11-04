/* ============================
   Interview Practice - Frontend
   Features:
   - Daily questions (3 per section)
   - Record audio / video per question (MediaRecorder)
   - Admin mode (front-end password)
   - Progress bar + streak
   - Optional Firebase upload (fill FIREBASE_CONFIG)
   ============================ */

/* ---------- Config ---------- */
// ADMIN password (front-end only). Change to your preferred password.
const ADMIN_PASSWORD = "admin123";

// Firebase config placeholder. Replace with your project's config to enable uploads.
// To create: console.firebase.google.com -> Add web app -> copy config object
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTHDOMAIN",
  projectId: "YOUR_PROJECTID",
  storageBucket: "YOUR_STORAGEBUCKET",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// toggle Firebase usage: set to true after you replace the config above
const USE_FIREBASE = FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY";

/* ---------- DOM ---------- */
const todayDateEl = document.getElementById("today-date");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const streakCountEl = document.getElementById("streak-count");
const resetStreakBtn = document.getElementById("reset-streak");

const sections = {
  basic: document.querySelector("#basic-section .questions"),
  technical: document.querySelector("#technical-section .questions"),
  behavior: document.querySelector("#behavior-section .questions"),
};
const submitBtn = document.getElementById("submit-btn");
const previousList = document.getElementById("previous-list");

/* Admin elements */
const adminBtn = document.getElementById("admin-btn");
const adminModal = document.getElementById("admin-modal");
const adminPassword = document.getElementById("admin-password");
const adminLoginBtn = document.getElementById("admin-login");
const adminPanelArea = document.getElementById("admin-panel-area");
const adminAuth = document.getElementById("admin-auth");
const adminSectionSelect = document.getElementById("admin-section-select");
const adminQText = document.getElementById("admin-q-text");
const adminAddBtn = document.getElementById("admin-add-btn");
const adminQuestionsList = document.getElementById("admin-questions-list");
const adminLogout = document.getElementById("admin-logout");
const closeAdmin = document.getElementById("close-admin");

/* ---------- Data: question banks ---------- */
let basicQ = [
  "Tell me about yourself.",
  "Why should we hire you?",
  "What are your strengths?",
  "What are your weaknesses?",
  "Where do you see yourself in 5 years?",
  "Describe your ideal job.",
  "Why do you want to work for our company?",
  "Tell me about your educational background.",
  "How do you handle pressure?",
  "What motivates you at work?",
  "How do you prioritize your tasks?",
  "What are your career goals?",
  "Describe your communication skills.",
  "What do you know about our organization?",
  "What are your hobbies and interests?",
  "How do you handle failure?",
  "What type of work environment do you prefer?",
  "Tell me about a time you worked in a team.",
  "What makes you different from other candidates?",
  "How do you stay organized?",
  "What do you like to do in your free time?",
  "How do you handle feedback or criticism?",
  "Describe your time management style.",
  "What are your salary expectations?",
  "Why did you choose your field of study?",
  "What is your greatest achievement so far?",
  "Describe a challenge you faced in college.",
  "What are you passionate about?",
  "How do you keep yourself updated?",
  "Who inspires you the most and why?",
  "How do you ensure quality in your work?",
  "What’s your preferred working style: team or individual?",
  "How would you describe yourself in three words?",
  "What is success to you?",
  "Tell me about your daily routine.",
  "If you could change one thing about yourself, what would it be?",
  "What do you do when you face difficulties?",
  "What are you currently learning or improving?",
  "How do you manage deadlines?",
  "How would you describe your leadership style?",
  "What is your biggest strength that helps in teamwork?",
  "How do you balance work and personal life?",
  "How do you stay positive during tough situations?",
  "What does professionalism mean to you?",
  "What have you learned from your college experience?",
  "How do you prepare for interviews?",
  "What kind of projects have you worked on?",
  "How do you contribute to a team?",
  "How do you manage conflicts at work?",
  "Do you prefer remote or office work, and why?"
];


let technicalQ = [
  "What are the main features of Java?",
  "Explain the concept of Object-Oriented Programming (OOP) in Java.",
  "What is the difference between JDK, JRE, and JVM?",
  "What is the difference between a class and an object?",
  "What are access modifiers in Java?",
  "Explain the concept of constructors in Java.",
  "What is the difference between default and parameterized constructors?",
  "What is method overloading and method overriding?",
  "What is inheritance in Java?",
  "Explain the use of the 'super' keyword in Java.",
  "What is polymorphism? Give an example.",
  "What is encapsulation and why is it important?",
  "What is abstraction? How is it achieved in Java?",
  "What is the difference between an abstract class and an interface?",
  "Can we create an object of an abstract class?",
  "What is a static variable and method in Java?",
  "What is the difference between static and non-static methods?",
  "What is the 'this' keyword used for?",
  "What is a final variable, method, and class?",
  "Explain the difference between '==’ and 'equals()' in Java.",
  "What are wrapper classes in Java?",
  "What is autoboxing and unboxing?",
  "What is a package in Java?",
  "What is the difference between import and package statements?",
  "Explain the difference between String, StringBuilder, and StringBuffer.",
  "What is an exception in Java?",
  "What is the difference between checked and unchecked exceptions?",
  "What is a try-catch block? Give an example.",
  "What is the purpose of finally block in Java?",
  "What are throw and throws keywords?",
  "What is the difference between throw and throws?",
  "What is a thread in Java?",
  "Explain the difference between process and thread.",
  "What is multithreading and why is it useful?",
  "How can you create a thread in Java?",
  "What are synchronized methods and blocks?",
  "What is the lifecycle of a thread in Java?",
  "What is the difference between Array and ArrayList?",
  "What is the difference between List, Set, and Map interfaces?",
  "What is the difference between HashMap and TreeMap?",
  "What is a HashSet? How does it work internally?",
  "What is the difference between Iterator and ListIterator?",
  "What is the difference between Comparable and Comparator interfaces?",
  "What is the use of the transient and volatile keywords?",
  "What is serialization and deserialization in Java?",
  "What is garbage collection in Java?",
  "How does the JVM manage memory?",
  "What is the difference between stack and heap memory?",
  "What is the 'synchronized' keyword used for?",
  "Explain the difference between wait(), notify(), and notifyAll().",
  "What are lambda expressions in Java 8?",
  "What are streams in Java 8?",
  "What is the Optional class in Java 8?",
  "What is functional interface?",
  "Explain default and static methods in interfaces (Java 8).",
  "What is the difference between Collection and Collections class?",
  "What are the differences between ArrayList and LinkedList?",
  "What is the purpose of the ConcurrentHashMap?",
  "Explain the concept of immutability in Java.",
  "What is the difference between shallow copy and deep copy?",
  "How does Java achieve platform independence?",
  "What is JIT compiler and its role in JVM?",
  "What is the difference between public, private, protected, and default?",
  "What are the access levels of members in Java?",
  "What is the main() method signature in Java?",
  "Why is main() method static?",
  "What is the use of the 'instanceof' operator?",
  "What is a nested class in Java?",
  "What is the difference between an inner class and a static nested class?",
  "What is an enum in Java?",
  "Can an interface extend another interface?",
  "Can an abstract class implement an interface?",
  "What is the difference between composition and inheritance?",
  "What are annotations in Java?",
  "What is reflection in Java?",
  "What is the use of the transient keyword?",
  "What are design patterns in Java? Name a few.",
  "What is a singleton class and how do you implement it?",
  "What is the difference between shallow and deep cloning?",
  "What is the 'var' keyword in Java?",
  "Explain the use of try-with-resources statement.",
  "What is JDBC and its main steps?",
  "How do you connect Java to a database?",
  "What is the difference between Statement and PreparedStatement?",
  "What is the difference between GET and POST methods in servlets?",
  "What is the difference between servlet and JSP?",
  "What is the purpose of the 'synchronized' keyword in concurrency?",
  "Explain the use of Stream API filters and maps.",
  "What is the difference between flatMap() and map()?",
  "What are functional interfaces? Give an example.",
  "What is the difference between HashMap and ConcurrentHashMap?",
  "What are default methods in interfaces?",
  "What is the difference between deep copy and shallow copy?",
  "What is Java memory model?",
  "What are daemon threads?",
  "What are generics in Java and why are they used?",
  "What is method reference in Java 8?",
  "Explain what is a module in Java 9."
];


let behaviorQ = [
  "Tell me about a time you faced a challenge at work or college.",
  "Describe a time when you worked under pressure.",
  "Give an example of teamwork in your past experience.",
  "Describe a situation where you had to solve a problem creatively.",
  "Tell me about a time you failed and what you learned from it.",
  "Describe a conflict you had with a team member and how you resolved it.",
  "How do you handle tight deadlines?",
  "Give an example of how you motivated yourself or others.",
  "Tell me about a time you had to adapt to change.",
  "Describe a project you took the lead on.",
  "How do you handle criticism?",
  "Tell me about a time you disagreed with your manager or teacher.",
  "Describe how you manage your time during multiple tasks.",
  "Tell me about a decision you made that was unpopular.",
  "Describe a time you went beyond expectations.",
  "How do you deal with team members who don’t contribute?",
  "Tell me about a time you helped someone in your team.",
  "Describe a stressful situation and how you handled it.",
  "Tell me about a time you took initiative.",
  "Give an example of setting and achieving a goal.",
  "Describe a time you learned something new quickly.",
  "Tell me about a mistake you made and how you fixed it.",
  "How do you maintain focus on long projects?",
  "Describe a time you improved a process or workflow.",
  "Tell me about a time you had to meet a tight deadline.",
  "Describe a time when your work was criticized.",
  "Give an example of a situation where you had to multitask.",
  "How do you handle disagreements in a team?",
  "Tell me about a time when you managed a difficult project.",
  "Describe a time when you had to learn a new skill fast.",
  "How do you ensure clear communication in your team?",
  "Give an example of when you handled a difficult customer or user.",
  "Describe how you stay motivated during repetitive work.",
  "Tell me about a situation where you resolved a misunderstanding.",
  "Describe a time you had to ask for help on a project.",
  "How do you handle unexpected challenges?",
  "Tell me about a time when you improved team performance.",
  "Describe your most successful project and your role in it.",
  "Tell me about a time you gave constructive feedback.",
  "Describe a situation where you showed leadership.",
  "Tell me about a time when you had to manage priorities.",
  "How do you stay calm under stress?",
  "Describe a time when you exceeded expectations.",
  "Tell me about a difficult goal you achieved.",
  "How do you handle conflicting instructions?",
  "Give an example of using your initiative.",
  "Describe a time you supported a struggling teammate.",
  "Tell me about a time when you took responsibility for a mistake.",
  "Describe a situation where you improved your own performance.",
  "How do you build good working relationships?"
];


/* ---------- Utilities ---------- */
const formatDateKey = (d = new Date()) => d.toISOString().slice(0,10); // YYYY-MM-DD
const todayKey = formatDateKey();
todayDateEl.textContent = new Date().toLocaleDateString();

/* ---------- Firebase init (optional) ---------- */
let firebaseApp, firestore, storage;
if (USE_FIREBASE) {
  try {
    firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
    firestore = firebase.firestore();
    storage = firebase.storage();
    console.log("Firebase initialized.");
  } catch (e) {
    console.warn("Firebase init failed", e);
  }
}

/* ---------- Persistence for question banks ---------- */
const QBANK_KEY = "qbank_v1";
function loadQuestionBank() {
  const raw = localStorage.getItem(QBANK_KEY);
  if (raw) {
    const obj = JSON.parse(raw);
    basicQ = obj.basic || basicQ;
    technicalQ = obj.technical || technicalQ;
    behaviorQ = obj.behavior || behaviorQ;
  } else {
    saveQuestionBank();
  }
}
function saveQuestionBank() {
  localStorage.setItem(QBANK_KEY, JSON.stringify({basic:basicQ, technical:technicalQ, behavior:behaviorQ}));
}

/* ---------- Generate daily questions ---------- */
function getRandom(arr, n=3) {
  const copy = arr.slice();
  for (let i = copy.length -1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0,n);
}

function createEmptyToday() {
  return {
    date: todayKey,
    basic: getRandom(basicQ),
    technical: getRandom(technicalQ),
    behavior: getRandom(behaviorQ),
    answers: {}, // structure: answers[section][index] = {text:'', media:{type:'audio'|'video', blobKey, url}}
    uploaded: false
  };
}

function ensureToday() {
  const raw = localStorage.getItem(todayKey);
  if (raw) return JSON.parse(raw);
  const obj = createEmptyToday();
  localStorage.setItem(todayKey, JSON.stringify(obj));
  return obj;
}

/* ---------- Rendering ---------- */
let todayObj = null;
function renderQuestions() {
  todayObj = ensureToday();
  for (const key of ["basic","technical","behavior"]) {
    const container = sections[key];
    container.innerHTML = "";
    todayObj[key].forEach((q, i) => {
      const qdiv = document.createElement("div");
      qdiv.className = "question";
      qdiv.dataset.section = key;
      qdiv.dataset.index = i;

      // current saved text or media
      const savedAnswer = (todayObj.answers[key] && todayObj.answers[key][i]) || {};

      qdiv.innerHTML = `
        <p><strong>Q${i+1}:</strong> ${q}</p>
        <textarea class="answer" placeholder="Type answer..." data-section="${key}" data-index="${i}">${savedAnswer.text || ""}</textarea>
        <div class="q-controls">
          <button class="small-btn record-audio" data-section="${key}" data-index="${i}">● Record Audio</button>
          <button class="small-btn record-video" data-section="${key}" data-index="${i}">● Record Video</button>
          <button class="small-btn play-media" data-section="${key}" data-index="${i}">▶ Play</button>
          <span class="media-status" data-section="${key}" data-index="${i}" style="margin-left:8px;color:#374151"></span>
        </div>
      `;
      container.appendChild(qdiv);

      // show media status if existing
      updateMediaStatus(key, i, savedAnswer);
    });
  }

  updateProgressUI();
  loadPreviousAttempts();
}

function updateMediaStatus(section, index, savedAnswer) {
  const statusEl = document.querySelector(`.media-status[data-section="${section}"][data-index="${index}"]`);
  if (!statusEl) return;
  const media = savedAnswer && savedAnswer.media;
  if (media && media.type) {
    statusEl.textContent = `Saved (${media.type})`;
  } else {
    statusEl.textContent = `No media`;
  }
}

/* ---------- Recording logic (per-question) ---------- */
const activeRecorders = {}; // key = `${section}_${index}` -> {recorder, chunks, stream, type}

async function startRecording(section, index, kind = "audio") {
  const key = `${section}_${index}`;
  if (activeRecorders[key]) return; // already running

  try {
    const constraints = kind === "audio" ? { audio:true, video:false } : { audio:true, video:{width:640, height:360} };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    const options = { mimeType: kind === "audio" ? "audio/webm" : "video/webm;codecs=vp8,opus" };
    const recorder = new MediaRecorder(stream, options);
    const chunks = [];
    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = async () => {
      const blob = new Blob(chunks, { type: kind === "audio" ? "audio/webm" : "video/webm" });
      const url = URL.createObjectURL(blob);
      saveMediaToToday(section, index, { type: kind==="audio"?"audio":"video", blob, url });
      // stop tracks
      stream.getTracks().forEach(t=>t.stop());
      delete activeRecorders[key];
      renderQuestions(); // update status
    };
    recorder.start();
    activeRecorders[key] = { recorder, chunks, stream, type: kind };
    // update UI to indicate recording
    const btn = document.querySelector(`.record-${kind}[data-section="${section}"][data-index="${index}"]`);
    if (btn) btn.textContent = "■ Stop";
    // change its listener to stop
    const stopHandler = () => stopRecording(section,index);
    btn.dataset.stopHandler = true;
    btn.onclick = stopHandler;

    // auto-stop after 2 minutes (safety)
    setTimeout(()=> {
      if (activeRecorders[key]) stopRecording(section,index);
    }, 2*60*1000);
  } catch (e) {
    alert("Permission denied or no device available: " + e.message);
  }
}

function stopRecording(section, index) {
  const key = `${section}_${index}`;
  const r = activeRecorders[key];
  if (!r) return;
  r.recorder.stop();
  // change buttons back will happen in recorder.onstop
  const btnAudio = document.querySelector(`.record-audio[data-section="${section}"][data-index="${index}"]`);
  const btnVideo = document.querySelector(`.record-video[data-section="${section}"][data-index="${index}"]`);
  if (btnAudio) btnAudio.textContent = "● Record Audio";
  if (btnVideo) btnVideo.textContent = "● Record Video";
}

/* Save media to today's object + optionally upload to firebase */
async function saveMediaToToday(section, index, mediaObj) {
  if (!todayObj.answers[section]) todayObj.answers[section] = [];
  todayObj.answers[section][index] = todayObj.answers[section][index] || {};
  todayObj.answers[section][index].media = { type: mediaObj.type };
  // we will store a local blobKey to enable playback in same browser session
  const blobKey = `${todayKey}_${section}_${index}_${Date.now()}`;
  // store blob in IndexedDB-like store -> use localStorage via URL.createObjectURL cannot be persisted across reloads.
  // Simpler approach: save blob in memory session map and also store a small placeholder in localStorage for metadata.
  sessionBlobs[blobKey] = mediaObj.blob;
  todayObj.answers[section][index].media.blobKey = blobKey;
  todayObj.answers[section][index].media.url = mediaObj.url; // works for current session

  localStorage.setItem(todayKey, JSON.stringify(todayObj));

  // optionally upload to firebase
  if (USE_FIREBASE && storage && firestore) {
    try {
      const remotePath = `submissions/${todayKey}/${section}_${index}_${Date.now()}.${mediaObj.type==="audio"?"webm":"webm"}`;
      const storageRef = storage.ref().child(remotePath);
      const uploadTask = storageRef.put(mediaObj.blob);
      uploadTask.on('state_changed',
        snapshot => {},
        err => console.error("Upload err", err),
        async () => {
          const downloadURL = await storageRef.getDownloadURL();
          // save metadata to firestore
          const docRef = firestore.collection("submissions").doc(todayKey);
          const doc = (await docRef.get()).exists ? (await docRef.get()).data() : null;
          const payload = { date: todayKey, uploadedAt: new Date().toISOString() };
          payload[`${section}_${index}`] = { url: downloadURL, type: mediaObj.type };
          await docRef.set({ ...(doc || {}), ...payload }, { merge:true });
          todayObj.uploaded = true;
          localStorage.setItem(todayKey, JSON.stringify(todayObj));
          console.log("Uploaded media to Firebase:", downloadURL);
        }
      );
    } catch (e) { console.warn("Firebase upload failed:", e); }
  }
}

/* small in-memory blob store for this session (used for playback) */
const sessionBlobs = {};

/* ---------- Play media ---------- */
function playSavedMedia(section, index) {
  const saved = (todayObj.answers[section] && todayObj.answers[section][index]) || {};
  const media = saved.media;
  if (!media) {
    alert("No media recorded for this question.");
    return;
  }
  const blobKey = media.blobKey;
  const url = media.url || null;
  if (blobKey && sessionBlobs[blobKey]) {
    const blob = sessionBlobs[blobKey];
    const blobUrl = URL.createObjectURL(blob);
    openPlayback(media.type, blobUrl);
  } else if (url) {
    // fallback to URL (this will work if page hasn't been reloaded or if it's a remote URL)
    openPlayback(media.type, url);
  } else {
    alert("Recording is not available in this session. (Reload cleared in-memory recording.)");
  }
}

function openPlayback(type, url) {
  const win = window.open("", "_blank", "width=640,height=480");
  if (!win) { alert("Popup blocked — allow popups for playback."); return; }
  if (type === "audio") {
    win.document.write(`<audio controls src="${url}" style="width:100%"></audio>`);
  } else {
    win.document.write(`<video controls src="${url}" style="width:100%"></video>`);
  }
}

/* ---------- Event wiring for record/play buttons ---------- */
document.addEventListener("click", (e) => {
  const recA = e.target.closest(".record-audio");
  const recV = e.target.closest(".record-video");
  const playB = e.target.closest(".play-media");
  if (recA) {
    const sec = recA.dataset.section;
    const idx = parseInt(recA.dataset.index,10);
    const key = `${sec}_${idx}`;
    if (activeRecorders[key]) stopRecording(sec, idx);
    else startRecording(sec, idx, "audio");
    return;
  }
  if (recV) {
    const sec = recV.dataset.section;
    const idx = parseInt(recV.dataset.index,10);
    const key = `${sec}_${idx}`;
    if (activeRecorders[key]) stopRecording(sec, idx);
    else startRecording(sec, idx, "video");
    return;
  }
  if (playB) {
    const sec = playB.dataset.section;
    const idx = parseInt(playB.dataset.index,10);
    playSavedMedia(sec, idx);
    return;
  }
});

/* ---------- Save answers (text + keep media keys) ---------- */
submitBtn.addEventListener("click", async () => {
  // gather textareas
  const textareas = document.querySelectorAll("textarea.answer");
  textareas.forEach(t => {
    const section = t.dataset.section;
    const index = parseInt(t.dataset.index,10);
    if (!todayObj.answers[section]) todayObj.answers[section] = [];
    todayObj.answers[section][index] = todayObj.answers[section][index] || {};
    todayObj.answers[section][index].text = t.value.trim();
  });
  localStorage.setItem(todayKey, JSON.stringify(todayObj));
  // update streak logic: if today completed all 9 answers, increment streak
  const completedCount = countCompletedAnswers(todayObj);
  if (completedCount === 9) {
    updateStreakOnCompletion();
  }
  alert("✅ Saved locally. " + completedCount + "/9 answered.");
updateProgressUI();
loadPreviousAttempts(); // 👈 Add this line to refresh the list


  // If Firebase configured, upload metadata + media blobs (media already uploaded on record)
  if (USE_FIREBASE && firestore) {
    try {
      const docRef = firestore.collection("submissions").doc(todayKey);
      // build metadata object (excluding blobs)
      const payload = { date: todayKey, answers: {} };
      for (const s of ["basic","technical","behavior"]) {
        if (!todayObj.answers[s]) continue;
        payload.answers[s] = [];
        for (let i=0;i<todayObj[s].length;i++){
          const a = todayObj.answers[s] && todayObj.answers[s][i];
          payload.answers[s][i] = { text: a ? a.text || "" : "" , media: a && a.media ? { type: a.media.type, blobKey: a.media.blobKey || null } : null };
        }
      }
      await docRef.set(payload, { merge:true });
      todayObj.uploaded = true;
      localStorage.setItem(todayKey, JSON.stringify(todayObj));
      console.log("Saved answers metadata to Firestore.");
    } catch (e) { console.warn("Firestore save error:", e); }
  }
});

/* ---------- Progress & streak ---------- */
function countCompletedAnswers(obj) {
  let c = 0;
  for (const s of ["basic","technical","behavior"]) {
    const arr = obj.answers[s] || [];
    for (let i=0;i<3;i++){
      const a = arr[i];
      if (a && ((a.text && a.text.length>0) || (a.media && a.media.type))) c++;
    }
  }
  return c;
}

// streak stored under 'streak_v1' as {count, lastDate}
const STREAK_KEY = "streak_v1";
function loadStreak() {
  const raw = localStorage.getItem(STREAK_KEY);
  if (!raw) return { count:0, last: null };
  return JSON.parse(raw);
}
function saveStreak(s) { localStorage.setItem(STREAK_KEY, JSON.stringify(s)); }

function updateStreakOnCompletion() {
  const s = loadStreak();
  const yesterday = new Date(Date.now() - 24*60*60*1000).toISOString().slice(0,10);
  if (s.last === yesterday) {
    s.count = (s.count||0) + 1;
  } else if (s.last === todayKey) {
    // already counted today
    return;
  } else {
    s.count = 1;
  }
  s.last = todayKey;
  saveStreak(s);
  renderStreak();
}

function renderStreak() {
  const s = loadStreak();
  streakCountEl.textContent = s.count || 0;
}

resetStreakBtn.addEventListener("click", () => {
  if (!confirm("Reset your streak?")) return;
  saveStreak({count:0, last:null});
  renderStreak();
});

/* ---------- Update progress UI ---------- */
function updateProgressUI() {
  const completed = countCompletedAnswers(todayObj);
  progressText.textContent = `${completed}/9`;
  const percent = Math.round((completed/9)*100);
  progressBar.style.width = `${percent}%`;
}

/* ---------- Previous attempts ---------- */
function loadPreviousAttempts() {
  previousList.innerHTML = "";
  // get saved days from localStorage
  const keys = Object.keys(localStorage)
    .filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k))
    .sort()
    .reverse();

  keys.forEach(k => {
    const obj = JSON.parse(localStorage.getItem(k));
    if (!obj || !obj.date) return;
    const completed = countCompletedAnswers(obj);
    const li = document.createElement("li");
    const dateLabel = new Date(k).toLocaleDateString();

    // 🔹 Added DELETE button here
    li.innerHTML = `
      <div><strong>${dateLabel}</strong> — ${completed}/9 answered</div>
      <div>
        <button class="small-btn view-day" data-key="${k}">View</button>
        <button class="small-btn delete-day" data-key="${k}">Delete</button>
      </div>
    `;
    previousList.appendChild(li);
  });
}

/* View a day's details in new window */
document.addEventListener("click", (e) => {
  const v = e.target.closest(".view-day");
  if (!v) return;
  const key = v.dataset.key;
  const obj = JSON.parse(localStorage.getItem(key));
  if (!obj) { alert("No data for that day."); return; }
  const w = window.open("", "_blank", "width=900,height=700");
  if (!w) { alert("Allow popups to view previous attempts."); return; }
  let html = `<head><title>Attempt ${obj.date}</title><style>body{font-family:Arial;padding:18px}</style></head><body>`;
  html += `<h2>Attempt: ${new Date(obj.date).toLocaleDateString()}</h2>`;
  ["basic","technical","behavior"].forEach(sec => {
    html += `<h3>${sec.toUpperCase()}</h3><ol>`;
    obj[sec].forEach((q,i) => {
      const a = obj.answers && obj.answers[sec] && obj.answers[sec][i];
      html += `<li><p><strong>Q:</strong> ${q}</p><p><strong>A:</strong> ${a && a.text ? a.text.replace(/\n/g,"<br>") : "<em>No text</em>"}</p>`;
      if (a && a.media && a.media.url) {
        if (a.media.type === "audio") html += `<audio controls src="${a.media.url}"></audio>`;
        else html += `<video controls src="${a.media.url}" width="320"></video>`;
      }
      html += `</li>`;
    });
    html += `</ol>`;
  });
  html += `</body>`;
  w.document.write(html);
});
// 🔹 Handle delete-day button click
document.addEventListener("click", (e) => {
  const del = e.target.closest(".delete-day");
  if (!del) return;
  const key = del.dataset.key;
  if (confirm(`Delete data for ${key}?`)) {
    localStorage.removeItem(key);
    alert("Deleted successfully!");
    loadPreviousAttempts();
  }
});


/* ---------- Admin panel logic (front-end protection) ---------- */
adminBtn.addEventListener("click", () => { adminModal.classList.remove("hidden"); });
closeAdmin.addEventListener("click", () => { adminModal.classList.add("hidden"); adminAuthReset(); });
adminLogout.addEventListener("click", () => { adminAuthReset(); });

adminLoginBtn.addEventListener("click", () => {
  const val = adminPassword.value || "";
  if (val === ADMIN_PASSWORD) {
    adminAuth.classList.add("hidden");
    adminPanelArea.classList.remove("hidden");
    renderAdminQuestions();
  } else {
    alert("Incorrect password.");
  }
});

function adminAuthReset() {
  adminAuth.classList.remove("hidden");
  adminPanelArea.classList.add("hidden");
  adminPassword.value = "";
}

/* Add question */
adminAddBtn.addEventListener("click", () => {
  const sec = adminSectionSelect.value;
  const q = adminQText.value.trim();
  if (!q) return alert("Enter a question text.");
  if (sec === "basic") basicQ.push(q);
  if (sec === "technical") technicalQ.push(q);
  if (sec === "behavior") behaviorQ.push(q);
  saveQuestionBank();
  adminQText.value = "";
  renderAdminQuestions();
  alert("Question added to " + sec);
});

/* render admin questions list */
function renderAdminQuestions() {
  adminQuestionsList.innerHTML = "";
  [["basic",basicQ],["technical",technicalQ],["behavior",behaviorQ]].forEach(([k,arr])=>{
    const h = document.createElement("div");
    h.innerHTML = `<strong>${k}</strong>`;
    adminQuestionsList.appendChild(h);
    arr.forEach((q,i) => {
      const d = document.createElement("div");
      d.className = "q-item";
      d.innerHTML = `<div>${q}</div>
        <div style="margin-top:6px"><button class="small-btn del-q" data-sec="${k}" data-i="${i}">Delete</button></div>`;
      adminQuestionsList.appendChild(d);
    });
  });
}

/* delete question */
document.addEventListener("click", (e) => {
  const d = e.target.closest(".del-q");
  if (!d) return;
  const sec = d.dataset.sec;
  const i = parseInt(d.dataset.i,10);
  if (!confirm("Delete this question?")) return;
  if (sec === "basic") basicQ.splice(i,1);
  if (sec === "technical") technicalQ.splice(i,1);
  if (sec === "behavior") behaviorQ.splice(i,1);
  saveQuestionBank();
  renderAdminQuestions();
});

/* ---------- Startup ---------- */
loadQuestionBank();
todayObj = ensureToday();
renderQuestions();
renderStreak();

/* ---------- Helpers / load event wiring ---------- */
window.addEventListener("beforeunload", () => {
  // ensure today's saved
  localStorage.setItem(todayKey, JSON.stringify(todayObj));
});

/* Initialize UI: wire up textarea listeners to mark progress in real-time */
document.addEventListener("input", (e) => {
  if (e.target.matches("textarea.answer")) {
    const section = e.target.dataset.section;
    const index = parseInt(e.target.dataset.index,10);
    if (!todayObj.answers[section]) todayObj.answers[section] = [];
    todayObj.answers[section][index] = todayObj.answers[section][index] || {};
    todayObj.answers[section][index].text = e.target.value;
    localStorage.setItem(todayKey, JSON.stringify(todayObj));
    updateProgressUI();
  }
});
