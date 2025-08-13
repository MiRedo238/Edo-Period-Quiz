const questions = [
    {
        question: "When did the Edo Period begin?",
        options: ["1600", "1603", "1615", "1620"],
        answer: "1603"
    },
    {
        question: "Who founded the Tokugawa shogunate?",
        options: ["Tokugawa Ieyasu", "Tokugawa Hidetada", "Tokugawa Iemitsu", "Tokugawa Yoshimune"],
        answer: "Tokugawa Ieyasu"
    },
    {
        question: "What was the former name of Tokyo during the Edo Period?",
        options: ["Kyoto", "Osaka", "Edo", "Nara"],
        answer: "Edo"
    },
    {
        question: "What was the social class system called during the Edo Period?",
        options: ["Shi-no-ko-sho", "Bushido", "Sakoku", "Sankin-kotai"],
        answer: "Shi-no-ko-sho"
    },
    {
        question: "Which battle established Tokugawa Ieyasu's dominance?",
        options: ["Battle of Nagakute", "Battle of Sekigahara", "Battle of Osaka", "Battle of Mimasetoge"],
        answer: "Battle of Sekigahara"
    },
    {
        question: "What was Japan's isolationist policy called?",
        options: ["Bushido", "Sakoku", "Sankin-kotai", "Kokutai"],
        answer: "Sakoku"
    },
    {
        question: "In the social hierarchy, which class ranked highest below the emperor and shogun?",
        options: ["Farmers", "Artisans", "Merchants", "Samurai"],
        answer: "Samurai"
    },
    {
        question: "What was the system requiring daimyo to spend alternate years in Edo called?",
        options: ["Sakoku", "Sankin-kotai", "Terakoya", "Metsuke"],
        answer: "Sankin-kotai"
    },
    {
        question: "Which European country was allowed limited trade with Japan during sakoku?",
        options: ["Portugal", "Spain", "Netherlands", "England"],
        answer: "Netherlands"
    },
    {
        question: "Where were Dutch traders confined during the Edo Period?",
        options: ["Nagasaki", "Dejima", "Yokohama", "Hakodate"],
        answer: "Dejima"
    },
    {
        question: "What were the elementary schools for commoners called?",
        options: ["Terakoya", "Hanko", "Shijuku", "Gogaku"],
        answer: "Terakoya"
    },
    {
        question: "Which art form featured woodblock prints?",
        options: ["Kabuki", "Noh", "Ukiyo-e", "Bunraku"],
        answer: "Ukiyo-e"
    },
    {
        question: "What does 'ukiyo-e' literally translate to?",
        options: ["Beautiful world pictures", "Floating world pictures", "Happy world pictures", "Dream world pictures"],
        answer: "Floating world pictures"
    },
    {
        question: "Who was the famous ukiyo-e artist known for 'The Great Wave'?",
        options: ["Utamaro", "Hokusai", "Hiroshige", "Sharaku"],
        answer: "Hokusai"
    },
    {
        question: "What was the pleasure district in Edo called?",
        options: ["Gion", "Yoshiwara", "Shimabara", "Pontocho"],
        answer: "Yoshiwara"
    },
    {
        question: "Which theatrical form was popular among merchants and townspeople?",
        options: ["Noh", "Kyogen", "Kabuki", "Gagaku"],
        answer: "Kabuki"
    },
    {
        question: "What was puppet theater called?",
        options: ["Kabuki", "Noh", "Bunraku", "Kyogen"],
        answer: "Bunraku"
    },
    {
        question: "What was the merchant class called in the social hierarchy?",
        options: ["Shi", "No", "Ko", "Sho"],
        answer: "Sho"
    },
    {
        question: "What were the four social classes in descending order?",
        options: ["Samurai, Farmers, Artisans, Merchants", "Farmers, Samurai, Merchants, Artisans", "Samurai, Merchants, Farmers, Artisans", "Farmers, Artisans, Samurai, Merchants"],
        answer: "Samurai, Farmers, Artisans, Merchants"
    },
    {
        question: "What was the Way of the Warrior code called?",
        options: ["Bushido", "Yamato-damashii", "Giri", "Ninjo"],
        answer: "Bushido"
    },
    {
        question: "Which religion was banned during most of the Edo Period?",
        options: ["Buddhism", "Shintoism", "Christianity", "Confucianism"],
        answer: "Christianity"
    },
    {
        question: "What were the government spies and inspectors called?",
        options: ["Metsuke", "Hatamoto", "Roju", "Wakadoshiyori"],
        answer: "Metsuke"
    },
    {
        question: "What was the council of elders that advised the shogun called?",
        options: ["Roju", "Hatamoto", "Fudai", "Tozama"],
        answer: "Roju"
    },
    {
        question: "What were direct retainers of the Tokugawa called?",
        options: ["Hatamoto", "Fudai", "Tozama", "Gokenin"],
        answer: "Hatamoto"
    },
    {
        question: "Which daimyo were considered outsiders and potential threats?",
        options: ["Fudai", "Tozama", "Hatamoto", "Gokenin"],
        answer: "Tozama"
    },
    {
        question: "What was the typical hairstyle for married women called?",
        options: ["Shimada", "Marumage", "Taka-shimada", "Ichogaeshi"],
        answer: "Marumage"
    },
    {
        question: "What was the traditional garment worn by both men and women?",
        options: ["Yukata", "Kimono", "Hakama", "Haori"],
        answer: "Kimono"
    },
    {
        question: "What was the outer coat worn over kimono called?",
        options: ["Hakama", "Haori", "Obi", "Tabi"],
        answer: "Haori"
    },
    {
        question: "What were the split-toe socks called?",
        options: ["Geta", "Zori", "Tabi", "Waraji"],
        answer: "Tabi"
    },
    {
        question: "What were wooden clogs called?",
        options: ["Geta", "Zori", "Waraji", "Tabi"],
        answer: "Geta"
    },
    {
        question: "What was the main staple food of common people?",
        options: ["Wheat", "Rice", "Millet", "Barley"],
        answer: "Rice"
    },
    {
        question: "What was fermented soybean paste called?",
        options: ["Soy sauce", "Miso", "Tofu", "Natto"],
        answer: "Miso"
    },
    {
        question: "Which festival celebrated the blooming of cherry blossoms?",
        options: ["Hanami", "Tanabata", "Obon", "Setsubun"],
        answer: "Hanami"
    },
    {
        question: "What was the summer festival for honoring ancestors called?",
        options: ["Hanami", "Tanabata", "Obon", "New Year"],
        answer: "Obon"
    },
    {
        question: "What were traveling inns called?",
        options: ["Ryokan", "Honjin", "Waki-honjin", "Hatago"],
        answer: "Hatago"
    },
    {
        question: "What was the most important highway connecting Edo and Kyoto?",
        options: ["Nakasendo", "Tokaido", "Koshu Kaido", "Oshu Kaido"],
        answer: "Tokaido"
    },
    {
        question: "How many stations were on the Tokaido road?",
        options: ["53", "69", "67", "51"],
        answer: "53"
    },
    {
        question: "What was the currency system based on during most of the Edo Period?",
        options: ["Silver", "Gold", "Copper", "Rice"],
        answer: "Gold"
    },
    {
        question: "What were gold coins called?",
        options: ["Ryo", "Momme", "Mon", "Kan"],
        answer: "Ryo"
    },
    {
        question: "What were copper coins called?",
        options: ["Ryo", "Momme", "Mon", "Bu"],
        answer: "Mon"
    },
    {
        question: "Which philosophy was promoted by the Tokugawa government?",
        options: ["Buddhism", "Shintoism", "Neo-Confucianism", "Taoism"],
        answer: "Neo-Confucianism"
    },
    {
        question: "Who was the famous Confucian scholar and advisor to early Tokugawa shoguns?",
        options: ["Hayashi Razan", "Ogyu Sorai", "Arai Hakuseki", "Motoori Norinaga"],
        answer: "Hayashi Razan"
    },
    {
        question: "What was the study of ancient Japanese literature and culture called?",
        options: ["Rangaku", "Kokugaku", "Yogaku", "Kangaku"],
        answer: "Kokugaku"
    },
    {
        question: "What was the study of Western learning called?",
        options: ["Rangaku", "Kokugaku", "Yogaku", "Kangaku"],
        answer: "Rangaku"
    },
    {
        question: "Which port was forced open by Commodore Perry in 1854?",
        options: ["Yokohama", "Shimoda", "Hakodate", "Nagasaki"],
        answer: "Shimoda"
    },
    {
        question: "What treaty ended Japan's isolation in 1854?",
        options: ["Treaty of Amity", "Treaty of Kanagawa", "Treaty of Commerce", "Treaty of Friendship"],
        answer: "Treaty of Kanagawa"
    },
    {
        question: "Who was the last Tokugawa shogun?",
        options: ["Tokugawa Yoshinobu", "Tokugawa Iemochi", "Tokugawa Iesada", "Tokugawa Ieyoshi"],
        answer: "Tokugawa Yoshinobu"
    },
    {
        question: "What was the restoration that ended the Edo Period called?",
        options: ["Meiji Restoration", "Taisho Restoration", "Showa Restoration", "Imperial Restoration"],
        answer: "Meiji Restoration"
    },
    {
        question: "In what year did the Edo Period end?",
        options: ["1867", "1868", "1869", "1870"],
        answer: "1868"
    },
    {
        question: "What was the fire-fighting system in Edo called?",
        options: ["Hikeshi", "Machi-bugyo", "Yoriki", "Doshin"],
        answer: "Hikeshi"
    },
    {
        question: "What were the city magistrates called?",
        options: ["Machi-bugyo", "Jisha-bugyo", "Kanjobugyo", "Roju"],
        answer: "Machi-bugyo"
    },
    {
        question: "What was the population of Edo at its peak?",
        options: ["500,000", "1 million", "1.5 million", "2 million"],
        answer: "1 million"
    },
    {
        question: "What were the three main castle towns besides Edo?",
        options: ["Kyoto, Osaka, Nagoya", "Kyoto, Osaka, Kanazawa", "Osaka, Nagoya, Sendai", "Kyoto, Nagoya, Hiroshima"],
        answer: "Kyoto, Osaka, Nagoya"
    },
    {
        question: "What was the practice of rice lending called?",
        options: ["Dosaku", "Kabu nakama", "Fudasashi", "Yoriai"],
        answer: "Fudasashi"
    },
    {
        question: "What were merchant guilds called?",
        options: ["Za", "Kabu nakama", "Tonya", "Dosaku"],
        answer: "Kabu nakama"
    },
    {
        question: "What was the term for masterless samurai?",
        options: ["Hatamoto", "Gokenin", "Ronin", "Ashigaru"],
        answer: "Ronin"
    },
    {
        question: "What were foot soldiers called?",
        options: ["Hatamoto", "Ashigaru", "Yoriki", "Doshin"],
        answer: "Ashigaru"
    },
    {
        question: "What was the tea ceremony called?",
        options: ["Chado", "Sado", "Both A and B", "Chanoyu"],
        answer: "Both A and B"
    },
    {
        question: "Who was the most famous tea master of the period?",
        options: ["Sen no Rikyu", "Furuta Oribe", "Kobori Enshu", "Katagiri Sekishu"],
        answer: "Sen no Rikyu"
    },
    {
        question: "What was flower arrangement called?",
        options: ["Ikebana", "Kado", "Both A and B", "Hanami"],
        answer: "Both A and B"
    },
    {
        question: "What was the martial art of swordsmanship called?",
        options: ["Kenjutsu", "Bushido", "Bujutsu", "Kyudo"],
        answer: "Kenjutsu"
    },
    {
        question: "What was the practice of archery called?",
        options: ["Kyudo", "Kenjutsu", "Jujutsu", "Naginata"],
        answer: "Kyudo"
    },
    {
        question: "What were licensed prostitutes called?",
        options: ["Geisha", "Yujo", "Oiran", "Tayuu"],
        answer: "Yujo"
    },
    {
        question: "What were female entertainers (not prostitutes) called?",
        options: ["Yujo", "Geisha", "Oiran", "Miko"],
        answer: "Geisha"
    },
    {
        question: "What was the highest rank of courtesan called?",
        options: ["Yujo", "Geisha", "Oiran", "Tayuu"],
        answer: "Tayuu"
    },
    {
        question: "What were comic books/illustrated stories called?",
        options: ["Manga", "Kibyoshi", "Kusazoshi", "Emakimono"],
        answer: "Kibyoshi"
    },
    {
        question: "What was the popular literature genre called?",
        options: ["Monogatari", "Gesaku", "Waka", "Haiku"],
        answer: "Gesaku"
    },
    {
        question: "Who was the famous haiku poet of the Edo Period?",
        options: ["Matsuo Basho", "Yosa Buson", "Kobayashi Issa", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What was a three-line poem called?",
        options: ["Waka", "Tanka", "Haiku", "Renga"],
        answer: "Haiku"
    },
    {
        question: "What was collaborative linked verse called?",
        options: ["Haiku", "Tanka", "Renga", "Waka"],
        answer: "Renga"
    },
    {
        question: "What were street performers called?",
        options: ["Sarugaku", "Dengaku", "Daikagura", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What was the New Year celebration called?",
        options: ["Oshogatsu", "Shogatsu", "Both A and B", "Gantan"],
        answer: "Both A and B"
    },
    {
        question: "What were portable shrines called?",
        options: ["Mikoshi", "Torii", "Shimenawa", "Kagura"],
        answer: "Mikoshi"
    },
    {
        question: "What was ritual suicide called?",
        options: ["Harakiri", "Seppuku", "Both A and B", "Junshi"],
        answer: "Both A and B"
    },
    {
        question: "What was following one's lord in death called?",
        options: ["Seppuku", "Junshi", "Harakiri", "Bushido"],
        answer: "Junshi"
    },
    {
        question: "What were the five highways called collectively?",
        options: ["Gokaido", "Godo", "Kaido", "Dochu"],
        answer: "Gokaido"
    },
    {
        question: "What was the mountain route between Edo and Kyoto called?",
        options: ["Tokaido", "Nakasendo", "Koshu Kaido", "Nikko Kaido"],
        answer: "Nakasendo"
    },
    {
        question: "What were Buddhist temples that registered citizens called?",
        options: ["Danka", "Terauke", "Honmatsu", "Jisha"],
        answer: "Terauke"
    },
    {
        question: "What was the system of temple registration called?",
        options: ["Terauke seido", "Danka seido", "Both A and B", "Jisha seido"],
        answer: "Terauke seido"
    },
    {
        question: "What were village headmen called?",
        options: ["Nanushi", "Shoya", "Kimoiri", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What was the lowest administrative unit in villages?",
        options: ["Goningumi", "Juningumi", "Hyakusho", "Mura"],
        answer: "Goningumi"
    },
    {
        question: "What were groups of five households called?",
        options: ["Goningumi", "Juningumi", "Yoriai", "Kumi"],
        answer: "Goningumi"
    },
    {
        question: "What was collective responsibility called?",
        options: ["Yoriai", "Renza", "Goningumi", "Kumi"],
        answer: "Renza"
    },
    {
        question: "What were annual tribute payments called?",
        options: ["Nengu", "Kura", "Kokudaka", "Tsubo"],
        answer: "Nengu"
    },
    {
        question: "What was the rice yield measurement system called?",
        options: ["Kokudaka", "Nengu", "Kura", "Tan"],
        answer: "Kokudaka"
    },
    {
        question: "What were the great famines of the Edo Period?",
        options: ["Kyoho, Tenmei, Tempo", "Kyoho, Kansei, Tempo", "Tenmei, Kansei, Tempo", "Kyoho, Tenmei, Kansei"],
        answer: "Kyoho, Tenmei, Tempo"
    },
    {
        question: "Which shogun implemented the Kyoho Reforms?",
        options: ["Tokugawa Yoshimune", "Tokugawa Ienobu", "Tokugawa Ietsugu", "Tokugawa Ieshige"],
        answer: "Tokugawa Yoshimune"
    },
    {
        question: "Who led the Kansei Reforms?",
        options: ["Tanuma Okitsugu", "Matsudaira Sadanobu", "Mizuno Tadakuni", "Abe Masahiro"],
        answer: "Matsudaira Sadanobu"
    },
    {
        question: "Who led the Tempo Reforms?",
        options: ["Matsudaira Sadanobu", "Mizuno Tadakuni", "Tanuma Okitsugu", "Abe Masahiro"],
        answer: "Mizuno Tadakuni"
    },
    {
        question: "What was the most common natural disaster during the Edo Period?",
        options: ["Earthquakes", "Floods", "Famines", "Fires"],
        answer: "Fires"
    },
    {
        question: "What was Edo's nickname due to frequent fires?",
        options: ["City of Water", "City of Flowers", "Flowers of Edo", "City of Wind"],
        answer: "Flowers of Edo"
    },
    {
        question: "What was the great fire of 1657 called?",
        options: ["Meireki Fire", "Furisode Fire", "Great Edo Fire", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What were fortune tellers called?",
        options: ["Onmyoji", "Uranai", "Ekisha", "Miko"],
        answer: "Ekisha"
    },
    {
        question: "What was the art of paper folding called?",
        options: ["Origami", "Kirigami", "Washi", "Kami"],
        answer: "Origami"
    },
    {
        question: "What were traditional Japanese playing cards called?",
        options: ["Karuta", "Hanafuda", "Uta-garuta", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What was the board game similar to chess called?",
        options: ["Go", "Shogi", "Sugoroku", "Kemari"],
        answer: "Shogi"
    },
    {
        question: "What was the ancient ball game called?",
        options: ["Kemari", "Sugoroku", "Daruma", "Tako"],
        answer: "Kemari"
    },
    {
        question: "What were traditional Japanese kites called?",
        options: ["Tako", "Daruma", "Hanetsuki", "Koma"],
        answer: "Tako"
    },
    {
        question: "What was the New Year's shuttlecock game called?",
        options: ["Hanetsuki", "Kemari", "Sugoroku", "Karuta"],
        answer: "Hanetsuki"
    },
    {
        question: "What were spinning tops called?",
        options: ["Koma", "Tako", "Daruma", "Kendama"],
        answer: "Koma"
    },
    {
        question: "What was the traditional ball and cup toy called?",
        options: ["Kendama", "Koma", "Tako", "Daruma"],
        answer: "Kendama"
    },
    {
        question: "What were traditional Japanese dolls called?",
        options: ["Ningyo", "Daruma", "Kokeshi", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "What was the autumn moon viewing festival called?",
        options: ["Tsukimi", "Hanami", "Tanabata", "Joya no Kane"],
        answer: "Tsukimi"
    },
    {
        question: "What were the temple bells rung on New Year's Eve called?",
        options: ["Joya no Kane", "Bonsho", "Suzu", "Kane"],
        answer: "Joya no Kane"
    },
    {
        question: "How many times were temple bells traditionally rung on New Year's Eve?",
        options: ["100", "108", "120", "88"],
        answer: "108"
    }
];
// ===== 100-QUESTION MODE ONLY – QUIZ LOGIC WIRED TO YOUR HTML =====

// --- State ---
let currentQuestionIndex = 0;
let score = 0;
let startTime = null;
const userAnswers = [];           // { userAnswer, correct }
const bookmarks = new Set();      // indices

// --- DOM refs (match your posted HTML) ---
const els = {
  // screens
  welcome: document.getElementById('welcome-screen'),
  quiz: document.getElementById('quiz-screen'),
  results: document.getElementById('results-screen'),

  // quiz header + stats
  currentMode: document.getElementById('current-mode'),
  questionCounter: document.getElementById('question-counter'),
  currentScore: document.getElementById('current-score'),
  accuracy: document.getElementById('accuracy'),

  // progress
  progressBar: document.getElementById('progress-bar'),
  progressText: document.getElementById('progress-text'),

  // question area
  questionCategory: document.getElementById('question-category'),
  questionDifficulty: document.getElementById('question-difficulty'),
  questionText: document.getElementById('question-text'),
  optionsContainer: document.getElementById('options-container'),
  hintBtn: document.getElementById('hint-btn'),
  hintText: document.getElementById('hint-text'),

  // nav
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),
  bookmarkBtn: document.getElementById('bookmark-btn'),

  // results
  finalScoreDisplay: document.getElementById('final-score-display'),
  scorePercentage: document.getElementById('score-percentage'),
  performanceLevel: document.getElementById('performance-level'),
  correctAnswers: document.getElementById('correct-answers'),
  incorrectAnswers: document.getElementById('incorrect-answers'),
  bookmarkedCount: document.getElementById('bookmarked-count'),
  timeTaken: document.getElementById('time-taken'),

  // action buttons
  restartBtn: document.getElementById('restart-btn'),
  newQuizBtn: document.getElementById('new-quiz-btn'),

  // sounds
  correctSound: document.getElementById('correct-sound'),
  incorrectSound: document.getElementById('incorrect-sound'),
};

const TOTAL = questions.length; // should be 100

// --- Helpers ---
function playSound(idEl) {
  try {
    if (!idEl) return;
    idEl.currentTime = 0;
    idEl.play().catch(() => {});
  } catch {}
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateProgress() {
  const pct = Math.round((currentQuestionIndex / TOTAL) * 100);
  if (els.progressBar) els.progressBar.style.width = `${pct}%`;
  if (els.progressText) els.progressText.textContent = `${pct}% Complete`;
}

function updateCounters() {
  if (els.currentScore) els.currentScore.textContent = score;
  if (els.questionCounter) els.questionCounter.textContent = `${currentQuestionIndex + 1} / ${TOTAL}`;
  const answered = currentQuestionIndex;
  const acc = answered > 0 ? Math.round((score / answered) * 100) : 0;
  if (els.accuracy) els.accuracy.textContent = `${acc}%`;
}

function updateBookmarkButton() {
  if (!els.bookmarkBtn) return;
  const bookmarked = bookmarks.has(currentQuestionIndex);
  els.bookmarkBtn.textContent = bookmarked ? '🔖 Bookmarked' : '🔖 Bookmark';
  els.bookmarkBtn.classList.toggle('bookmarked', bookmarked);
}

// --- Quiz flow ---
function startQuiz100() {
  // hide welcome, show quiz
  if (els.welcome) els.welcome.style.display = 'none';
  if (els.results) els.results.style.display = 'none';
  if (els.quiz) els.quiz.style.display = 'block';

  if (els.currentMode) els.currentMode.textContent = 'Master Challenge';
  startTime = Date.now();
  currentQuestionIndex = 0;
  score = 0;
  userAnswers.length = 0;
  bookmarks.clear();

  loadQuestion();
}

function loadQuestion() {
  if (currentQuestionIndex >= TOTAL) {
    showResults();
    return;
  }

  const q = questions[currentQuestionIndex];

  // category/difficulty not in your data; set placeholders
  if (els.questionCategory) els.questionCategory.textContent = 'Edo Period';
  if (els.questionDifficulty) els.questionDifficulty.textContent = '★★☆';

  if (els.questionText) els.questionText.textContent = q.question;
  if (els.optionsContainer) els.optionsContainer.innerHTML = '';

  // build options
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(opt, btn));
    els.optionsContainer.appendChild(btn);
  });

  // hint is not used in this dataset
  if (els.hintText) els.hintText.style.display = 'none';
  if (els.hintBtn) els.hintBtn.style.display = 'none';

  updateCounters();
  updateProgress();
  updateBookmarkButton();

  // nav states
  if (els.prevBtn) els.prevBtn.disabled = currentQuestionIndex === 0;
  if (els.nextBtn) els.nextBtn.disabled = !userAnswers[currentQuestionIndex];
}

function selectAnswer(selected, btnEl) {
  const q = questions[currentQuestionIndex];
  const isCorrect = selected === q.answer;

  userAnswers[currentQuestionIndex] = { userAnswer: selected, correct: isCorrect };

  // mark buttons
  document.querySelectorAll('.option-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add('correct');
  });
  if (isCorrect) {
    btnEl.classList.add('correct');
    score++;
    playSound(els.correctSound);
  } else {
    btnEl.classList.add('incorrect');
    playSound(els.incorrectSound);
  }

  updateCounters();
  if (els.nextBtn) els.nextBtn.disabled = false;

  // auto-advance after a short delay
  setTimeout(nextQuestion, 900);
}

function nextQuestion() {
  if (currentQuestionIndex < TOTAL - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else {
    showResults();
  }
}

function previousQuestion() {
  if (currentQuestionIndex === 0) return;
  currentQuestionIndex--;
  loadQuestion();

  // re-show prior selection, if any
  const ans = userAnswers[currentQuestionIndex];
  if (!ans) return;
  document.querySelectorAll('.option-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent === ans.userAnswer) {
      b.classList.add(ans.correct ? 'correct' : 'incorrect');
    }
    if (b.textContent === questions[currentQuestionIndex].answer) {
      b.classList.add('correct');
    }
  });
}

function toggleBookmark() {
  if (bookmarks.has(currentQuestionIndex)) bookmarks.delete(currentQuestionIndex);
  else bookmarks.add(currentQuestionIndex);
  updateBookmarkButton();
}

function showResults() {
  if (els.quiz) els.quiz.style.display = 'none';
  if (els.results) els.results.style.display = 'block';

  const secs = Math.round((Date.now() - startTime) / 1000);
  const pct = Math.round((score / TOTAL) * 100);

  if (els.finalScoreDisplay)
    els.finalScoreDisplay.innerHTML = `<span class="score-number">${score}</span><span class="score-total">/ ${TOTAL}</span>`;
  if (els.scorePercentage) els.scorePercentage.textContent = `${pct}%`;
  if (els.correctAnswers) els.correctAnswers.textContent = score;
  if (els.incorrectAnswers) els.incorrectAnswers.textContent = TOTAL - score;
  if (els.bookmarkedCount) els.bookmarkedCount.textContent = bookmarks.size;
  if (els.timeTaken) els.timeTaken.textContent = formatTime(secs);

  // simple performance label
  let level = 'Beginner Scholar 📝';
  if (pct >= 95) level = 'Edo Period Master 🏯';
  else if (pct >= 85) level = 'Scholar Samurai 📚';
  else if (pct >= 75) level = 'Learned Merchant 🏪';
  else if (pct >= 65) level = 'Village Teacher 📖';
  else if (pct >= 50) level = 'Curious Student 🎓';
  if (els.performanceLevel) els.performanceLevel.textContent = level;
}

// --- Events ---
els.prevBtn && els.prevBtn.addEventListener('click', previousQuestion);
els.nextBtn && els.nextBtn.addEventListener('click', nextQuestion);
els.bookmarkBtn && els.bookmarkBtn.addEventListener('click', toggleBookmark);

els.restartBtn && els.restartBtn.addEventListener('click', () => startQuiz100());
els.newQuizBtn && els.newQuizBtn.addEventListener('click', () => startQuiz100());

// Start immediately in 100-question mode
startQuiz100();
