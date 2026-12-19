
function saveMood(mood) {
    const today = new Date().toISOString().split("T")[0];
  
    const moodHistory = JSON.parse(
      localStorage.getItem("iqraMoods") || "{}"
    );
  
    moodHistory[today] = mood;
  
    localStorage.setItem(
      "iqraMoods",
      JSON.stringify(moodHistory)
    );
  
    const messages = {
      Happy: "May your happiness continue. ♡",
      Okay: "It's okay to take things one step at a time. ♡",
      Tired: "You deserve some rest. Take a gentle break. ♡",
      Anxious: "Take a slow breath. You can pause for a moment. ♡",
      Sad: "Be gentle with yourself. You don't have to figure everything out today. ♡"
    };
  
    const message = document.getElementById("mood-message");
  
    if (message) {
      message.textContent =
        `Your mood today: ${mood}. ${messages[mood]}`;
    }
  }
  

  
  function showSavedMood() {
    const today = new Date().toISOString().split("T")[0];
  
    const moodHistory = JSON.parse(
      localStorage.getItem("iqraMoods") || "{}"
    );
  
    const savedMood = moodHistory[today];
  
    if (savedMood) {
      const message = document.getElementById("mood-message");
  
      if (message) {
        message.textContent = `Your mood today: ${savedMood}. ♡`;
      }
    }
  }
  
  document.addEventListener("DOMContentLoaded", showSavedMood);
  
function saveJournalEntry() {
    const entry = document.getElementById("journal-entry").value.trim();
  
    if (entry === "") {
      document.getElementById("journal-message").textContent =
        "Please write something before saving. ♡";
      return;
    }
  
    const entries = JSON.parse(
      localStorage.getItem("iqraJournal") || "[]"
    );
  
    entries.push({
      date: new Date().toLocaleDateString(),
      text: entry
    });
  
    localStorage.setItem("iqraJournal", JSON.stringify(entries));
  
    document.getElementById("journal-message").textContent =
      "Your thoughts have been saved. ♡";
  
    document.getElementById("journal-entry").value = "";
  }
  
function showDuas(mood) {

    const duaData = {
  
      happy: {
        title: "For Happiness & Gratitude",
        label: "QURANIC AYAH · SURAH IBRAHIM 14:7",
        arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        urdu: "اگر تم شکر ادا کرو گے تو میں تمہیں اور زیادہ دوں گا۔",
        english: "If you are grateful, I will surely increase you.",
        source: "Quran 14:7"
      },
  
      okay: {
        title: "For Peace of Heart",
        label: "QURANIC AYAH · SURAH AR-RA'D 13:28",
        arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        urdu: "یاد رکھو! اللہ کے ذکر سے دلوں کو اطمینان ملتا ہے۔",
        english: "Surely, in the remembrance of Allah hearts find comfort.",
        source: "Quran 13:28"
      },
  
      tired: {
        title: "For Tiredness & Laziness",
        label: "MASNOON DUA",
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ",
        urdu: "اے اللہ! میں بے بسی اور سستی سے تیری پناہ مانگتا ہوں۔",
        english: "O Allah, I seek refuge in You from helplessness and laziness.",
        source: "Sahih al-Bukhari 6369"
      },
  
      anxious: {
        title: "For Worry & Anxiety",
        label: "MASNOON DUA",
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
        urdu: "اے اللہ! میں فکر اور غم سے تیری پناہ مانگتا ہوں۔",
        english: "O Allah, I seek refuge in You from worry and grief.",
        source: "Sahih al-Bukhari 6369"
      },
  
      sad: {
        title: "For Sadness & Difficult Times",
        label: "QURANIC AYAH · SURAH AL-BAQARAH 2:156",
        arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
        urdu: "بے شک ہم اللہ ہی کے ہیں اور ہمیں اسی کی طرف لوٹ کر جانا ہے۔",
        english: "Indeed, we belong to Allah, and indeed, to Him we will return.",
        source: "Quran 2:156"
      }
  
    };
  
    const selectedDua = duaData[mood];
  
    document.getElementById("dua-content").innerHTML = `
      <div class="dua-card">
        <span class="dua-label">${selectedDua.label}</span>
        <h3>${selectedDua.title}</h3>
        <p class="arabic" dir="rtl">${selectedDua.arabic}</p>
        <p class="urdu" dir="rtl">${selectedDua.urdu}</p>
        <p>${selectedDua.english}</p>
        <small>Source: ${selectedDua.source}</small>
      </div>
    `;
  
  }

  function saveGratitude() {
    const gratitude = {
      first: document.getElementById("gratitude-one").value,
      second: document.getElementById("gratitude-two").value,
      third: document.getElementById("gratitude-three").value
    };
  
    localStorage.setItem("iqraGratitude", JSON.stringify(gratitude));
  
    document.getElementById("gratitude-message").textContent =
      "Your gratitude has been saved. ♡";
  }

  function loadGratitude() {
    const savedGratitude = JSON.parse(
      localStorage.getItem("iqraGratitude")
    );
  
    if (savedGratitude) {
      document.getElementById("gratitude-one").value = savedGratitude.first;
      document.getElementById("gratitude-two").value = savedGratitude.second;
      document.getElementById("gratitude-three").value = savedGratitude.third;
    }
  }
  
  if (document.getElementById("gratitude-one")) {
    loadGratitude();
  }