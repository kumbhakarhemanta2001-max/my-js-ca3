 var qData = [
  { q: "জাপান সম্প্রতি কোন ক্ষেত্রে রপ্তানি নীতিতে শিথিলতা এনেছে?", a: "প্রতিরক্ষা সরঞ্জাম", opts: ["কৃষি পণ্য", "প্রতিরক্ষা সরঞ্জাম", "ওষুধ", "ইলেকট্রনিক্স"] },
  { q: "জাপানের নতুন রপ্তানি নীতির মূল উদ্দেশ্য কী?", a: "মিত্র দেশগুলোর সাথে নিরাপত্তা সহযোগিতা বৃদ্ধি", opts: ["অর্থনৈতিক উন্নয়ন", "রপ্তানি বৃদ্ধি", "মিত্র দেশগুলোর সাথে নিরাপত্তা সহযোগিতা বৃদ্ধি", "প্রযুক্তি উন্নয়ন"] },
  { q: "১৫ বছরের নিচে শিশুদের সোশ্যাল মিডিয়া নিয়ন্ত্রণ আইন কোন দেশ পাস করেছে?", a: "Turkey", opts: ["China", "USA", "Turkey", "France"] },
  { q: "Turkey-এর নতুন সোশ্যাল মিডিয়া আইনের প্রধান লক্ষ্য কী?", a: "শিশুদের অনলাইন সুরক্ষা নিশ্চিত করা", opts: ["ইন্টারনেট স্পিড বৃদ্ধি", "শিশুদের অনলাইন সুরক্ষা নিশ্চিত করা", "সোশ্যাল মিডিয়া আয় বৃদ্ধি", "বিজ্ঞাপন নিয়ন্ত্রণ"] },
  { q: "Turkey-এর সোশ্যাল মিডিয়া আইনের একটি উল্লেখযোগ্য বৈশিষ্ট্য কী?", a: "অভিভাবকের অনুমতি বাধ্যতামূলক হতে পারে", opts: ["১৮ বছরের নিচে সম্পূর্ণ নিষেধাজ্ঞা", "অভিভাবকের অনুমতি বাধ্যতামূলক হতে পারে", "সব অ্যাপ বন্ধ", "শুধুমাত্র গেম নিষিদ্ধ"] },
  { q: "Bangladesh-এর ভুট্টা বাজারে India শীর্ষস্থান হারানোর প্রধান কারণ কী?", a: "এথানল চাহিদা বৃদ্ধি", opts: ["আবহাওয়া পরিবর্তন", "উৎপাদন কমে যাওয়া", "এথানল চাহিদা বৃদ্ধি", "আমদানি বৃদ্ধি"] },
  { q: "এথানল মূলত কী হিসেবে ব্যবহৃত হয়?", a: "জ্বালানি", opts: ["খাদ্য", "সার", "জ্বালানি", "প্লাস্টিক"] },
  { q: "AU Small Finance Bank-এ ED ও WTD হিসেবে কাকে নিয়োগ দেওয়া হয়েছে?", a: "Vivek Tripathi", opts: ["Rajesh Agarwal", "Vivek Tripathi", "Parminder Singh", "Herjit Bhalla"] },
  { q: "Vivek Tripathi-এর নিয়োগ কোন সংস্থা অনুমোদন করেছে?", a: "RBI", opts: ["SEBI", "NABARD", "RBI", "Finance Ministry"] },
  { q: "Bank of India ও Bank of Baroda-এর CEO-দের মেয়াদ কত বছর বাড়ানো হয়েছে?", a: "৩ বছর", opts: ["১ বছর", "২ বছর", "৩ বছর", "৫ বছর"] },
  { q: "ব্যাঙ্ক CEO-দের মেয়াদ বৃদ্ধি কে অনুমোদন করে?", a: "ACC", opts: ["RBI", "ACC", "SEBI", "NABARD"] },
  { q: "Upendra Dwivedi কোন সংস্থার Hall of Fame-এ অন্তর্ভুক্ত হয়েছেন?", a: "US Army War College", opts: ["NATO", "US Army War College", "UN", "IMF"] },
  { q: "Upendra Dwivedi-এর প্রাপ্ত আন্তর্জাতিক সম্মাননার নাম কী?", a: "International Hall of Fame", opts: ["Padma Shri", "Gallantry Award", "International Hall of Fame", "Bharat Ratna"] },
  { q: "Power Finance Corporation-এর নতুন ডিরেক্টর হিসেবে কে নিযুক্ত হয়েছেন?", a: "Rajesh Kumar Agarwal", opts: ["Vivek Tripathi", "Rajesh Kumar Agarwal", "Shiv Agarwal", "Bhalla"] },
  { q: "NASSCOM-এর নতুন চেয়ারম্যান কে হয়েছেন?", a: "Srikanth Velamakanni", opts: ["Parminder Singh", "Srikanth Velamakanni", "Mukesh Ambani", "Sundar Pichai"] },
  { q: "Srikanth Velamakanni কোন বিষয়ের ওপর বিশেষজ্ঞ হিসেবে পরিচিত?", a: "AI", opts: ["Banking", "AI", "Agriculture", "Defence"] },
  { q: "Dabur India-এর 'India Business CEO' হিসেবে কে নিযুক্ত হয়েছেন?", a: "Herjit S Bhalla", opts: ["Parminder Singh", "Herjit S Bhalla", "Rajesh Agarwal", "Tripathi"] },
  { q: "Herjit S Bhalla-এর নিয়োগ কবে থেকে কার্যকর হয়েছে?", a: "২৩ এপ্রিল ২০২৬", opts: ["১ জানুয়ারি ২০২৬", "১৫ মার্চ ২০২৬", "২৩ এপ্রিল ২০২৬", "১ মে ২০২৬"] },
  { q: "Reliance Enterprise Intelligence Limited-এর CEO পদে কে রয়েছেন?", a: "Parminder Singh", opts: ["Mukesh Ambani", "Srikanth Velamakanni", "Parminder Singh", "Bhalla"] },
  { q: "Bikaji Foods International-এর চেয়ারম্যান শিব রতন আগরওয়াল কোথায় প্রয়াত হন?", a: "Chennai", opts: ["Delhi", "Mumbai", "Chennai", "Jaipur"] }
];
  var curQ = 0, userScore = 0, qTimer, secLeft = 15;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    if (curQ >= qData.length) { showResult(); return; }
    secLeft = 15;
    document.getElementById("timer-box").innerHTML = secLeft;
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + "/" + qData.length;
    document.getElementById("main-q-text").innerHTML = qData[curQ].q;
    
    var optsHtml = "";
    qData[curQ].opts.forEach(opt => {
        optsHtml += `<button class="opt-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });
    document.getElementById("main-opt-container").innerHTML = optsHtml;
    startTimer();
}

function startTimer() {
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if (secLeft <= 0) { 
            clearInterval(qTimer);
            checkAnswer(null, ""); 
        }
    }, 1000);
}

function checkAnswer(btn, selected) {
    clearInterval(qTimer);
    var correct = qData[curQ].a.trim();
    var btns = document.getElementsByClassName("opt-btn");
    
    
    for (let b of btns) {
        b.disabled = true;
        if (b.innerText.trim() === correct) {
            b.classList.add("correct-ans");
        }
    }

    
    if (selected.trim() === correct) {
        userScore++;
        document.getElementById("score-val").innerText = userScore;
    } else if (btn) {
        btn.classList.add("wrong-ans");
    }

    curQ++;
    setTimeout(loadQuestion, 1500);
}

function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("result-area").style.display = "block";
    
    var finalScore = userScore;
    var totalQ = qData.length;
    var feedback = "";
    var color = "";

    
    if (finalScore === totalQ) {
        feedback = "Outstanding! 🌟";
        color = "#388e3c";
    } else if (finalScore >= totalQ * 0.8) {
        feedback = "Very Good! 👏";
        color = "#0d47a1";
    } else if (finalScore >= totalQ * 0.5) {
        feedback = "Good! 👍";
        color = "#f57c00";
    } else {
        feedback = "Need More Practice! 📚";
        color = "#d32f2f";
    }

    document.getElementById("res-score").innerHTML = `
        <div style="color: ${color}; font-weight: bold; margin-bottom: 10px;">${feedback}</div>
        <div style="font-size: 2.5rem;">${finalScore} / ${totalQ}</div>
    `;
}