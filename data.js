// TOEFL Quest — Content & Progressive Difficulty Question Bank
// Tiers: "Dasar", "Menengah", "Lanjutan"
// All questions include detailed Indonesian explanations (pembahasan) and trap analyses.

window.TOEFL_DATA = {
  badges: [
    { id: "first_step", name: "First Step", desc: "Selesaikan 1 konsep dasar TOEFL", icon: "🌱", condition: (s) => s.masteredConcepts.length >= 1 },
    { id: "concept_scholar", name: "Concept Scholar", desc: "Kuasai 5 konsep dasar TOEFL", icon: "📘", condition: (s) => s.masteredConcepts.length >= 5 },
    { id: "combo_master", name: "Combo x5", desc: "Capai 5 jawaban benar beruntun", icon: "🔥", condition: (s) => s.bestStreak >= 5 },
    { id: "grammar_ace", name: "Grammar Ace", desc: "Mainkan Grammar Blitz & raih skor ≥ 100", icon: "⚡", condition: (s) => (s.highScores.grammar || 0) >= 100 },
    { id: "eagle_eye", name: "Eagle Eye", desc: "Selesaikan Error Hunter tanpa salah", icon: "🦅", condition: (s) => s.perfectGames.includes("error") },
    { id: "detective", name: "Reading Detective", desc: "Selesaikan 1 paket Reading Detective", icon: "🔍", condition: (s) => (s.gamesPlayed.reading || 0) >= 1 },
    { id: "sharp_ear", name: "Sharp Ear", desc: "Selesaikan 1 sesi Listening Echo", icon: "🎧", condition: (s) => (s.gamesPlayed.listening || 0) >= 1 },
    { id: "xp_500", name: "TOEFL Warrior", desc: "Kumpulkan total 500 XP", icon: "🏆", condition: (s) => s.xp >= 500 },
    { id: "daily_goal_1", name: "Target Tercapai", desc: "Penuhi Target Harian XP pertamamu", icon: "🎯", condition: (s) => (s.completedDates || []).length >= 1 },
    { id: "daily_streak_3", name: "Konsisten 3 Hari", desc: "Capai Target Harian 3 hari berturut-turut", icon: "📅", condition: (s) => (s.dailyStreak || 0) >= 3 }
  ],

  concepts: [
    {
      id: "sv_agreement",
      section: "Structure",
      title: "Subject–Verb Agreement & Prepositional Traps",
      level: "Dasar",
      summary: "Menentukan kata kerja tunggal/jamak yang tepat saat subjek dipisahkan oleh frasa preposisi.",
      explanation: `Di soal TOEFL Structure, pembuat soal sangat sering menjebak peserta dengan meletakkan <strong>Prepositional Phrase</strong> (seperti <em>of..., in..., with..., along with...</em>) di antara <strong>Subject</strong> dan <strong>Verb</strong>.<br><br>
      Aturan emasnya: <strong>Subject tidak pernah berada di dalam prepositional phrase!</strong> Selalu temukan subjek inti sebelum kata depan pertama, lalu cocokkan dengan verb-nya.`,
      formula: "Subject (Inti) + [of / in / on / with + Noun] + Verb (ikut Subject Inti!)",
      examples: [
        { en: "The <u>quality</u> of these recordings <u>is</u> remarkable.", id: "Inti subjek adalah 'quality' (tunggal), bukan 'recordings'. Jadi pakai 'is'." },
        { en: "Several <u>species</u> of desert frogs <u>survive</u> underground.", id: "'Species' di sini jamak ('several'), jadi verb-nya 'survive' (tanpa -s)." }
      ],
      trap: "Jebakan umum: melihat kata benda tepat sebelum verb (misal 'recordings') lalu memilih 'are'. Abaikan frasa di antara subjek dan verb!",
      miniCheck: {
        question: "The collection of rare manuscripts donated by the alumni _____ currently on display.",
        options: ["are", "is", "were", "have been"],
        correct: 1,
        explanation: "Subjek intinya adalah 'The collection' (tunggal). Frasa 'of rare manuscripts donated by the alumni' hanyalah penjelas. Maka kata kerja tunggal yang tepat adalah 'is'."
      }
    },
    {
      id: "clauses_connectors",
      section: "Structure",
      title: "Clauses, Connectors & Double Subject Trap",
      level: "Dasar",
      summary: "Membedakan jumlah klausa dan penghubung (connector) agar kalimat tidak kekurangan atau kelebihan verb.",
      explanation: `Setiap kalimat lengkap wajib punya minimal <strong>1 Subject + 1 Verb</strong>. Jika ada <strong>2 klausa</strong> (2 pasang Subject-Verb), wajib ada tepat <strong>1 Connector</strong> (seperti <em>because, although, which, that, while, since</em>).<br><br>
      Rumus cepat: <strong>Jumlah Verb = Jumlah Connector + 1</strong>.`,
      formula: "Clause 1 (S + V) + Connector + Clause 2 (S + V)",
      examples: [
        { en: "<u>Because</u> the experiment failed, the team <u>revised</u> the hypothesis.", id: "Ada 1 connector ('Because') dan 2 verb ('failed', 'revised'). Sah!" },
        { en: "The city <u>that</u> sits on the river <u>grew</u> rapidly.", id: "'That' berfungsi sebagai connector sekaligus subject untuk 'sits'." }
      ],
      trap: "Jebakan ganda: menggunakan 'Although ... but ...' dalam satu kalimat! Dalam bahasa Inggris formal TOEFL, cukup satu connector ('Although A, B' atau 'A, but B').",
      miniCheck: {
        question: "_____ the solar panels were installed last month, the building has reduced its grid usage by 40%.",
        options: ["Despite", "Because of", "Since", "However"],
        correct: 2,
        explanation: "Setelah koma ada klausa lengkap ('the building has reduced...'), dan di bagian awal juga ada klausa lengkap ('the solar panels were installed...'). Kita butuh connector klausa: 'Since' (karena). 'Despite' dan 'Because of' hanya diikuti noun phrase, sedangkan 'However' bukan subordinating connector."
      }
    },
    {
      id: "parallelism",
      section: "Structure",
      title: "Parallel Structure (Kesejajaran Bentuk)",
      level: "Menengah",
      summary: "Menyamakan bentuk tata bahasa pada kata atau frasa yang dihubungkan oleh and, or, but, serta paired conjunctions.",
      explanation: `Setiap elemen yang dihubungkan oleh kata sambung setara (<em>and, or, but</em>) atau pasangan (<em>both...and, either...or, neither...nor, not only...but also</em>) harus memiliki <strong>kelas kata dan bentuk gramatikal yang sama</strong>.<br><br>
      Jika di kiri berupa <em>gerund (V-ing)</em>, di kanan juga harus <em>gerund</em>. Jika berupa <em>noun</em>, pasangannya juga <em>noun</em>.`,
      formula: "A, B, and C  →  (Noun, Noun, and Noun) / (V-ing, V-ing, and V-ing)",
      examples: [
        { en: "The program aims to <u>educate</u>, <u>inspire</u>, and <u>empower</u> young scientists.", id: "Ketiganya verb dasar (infinitive) setelah 'to'." },
        { en: "She is skilled not only in <u>data analysis</u> but also in <u>public speaking</u>.", id: "Keduanya prepositional phrase ('in + noun phrase')." }
      ],
      trap: "Hati-hati dengan 'not only ... but also': perhatikan posisi kata setelah 'not only'. Bentuk setelah 'but also' harus persis sama dengan bentuk setelah 'not only'.",
      miniCheck: {
        question: "Effective urban planning requires balancing economic growth, environmental protection, and _____.",
        options: ["to ensure social equity", "social equity", "equitable socially", "it ensures social equity"],
        correct: 1,
        explanation: "Daftar objek setelah 'balancing' berupa Noun Phrase: 'economic growth' (NP), 'environmental protection' (NP), maka elemen ketiga juga harus Noun Phrase: 'social equity'."
      }
    },
    {
      id: "word_form",
      section: "Structure",
      title: "Word Form & Suffixes (Noun, Adj, Adv)",
      level: "Dasar",
      summary: "Mengenali akhiran kata untuk membedakan Noun, Verb, Adjective, dan Adverb di soal Written Expression.",
      explanation: `Soal Error Identification (Written Expression) sering menukar kelas kata, misalnya menaruh <em>Adjective</em> padahal yang dibutuhkan <em>Adverb</em>, atau menaruh <em>Noun</em> padahal butuh <em>Adjective</em>.<br><br>
      • <strong>Adjective</strong> menjelaskan Noun (akhiran: <em>-ous, -ive, -al, -ic, -able</em>).<br>
      • <strong>Adverb</strong> menjelaskan Verb, Adjective, atau Adverb lain (umumnya berakhiran <em>-ly</em>).<br>
      • <strong>Noun</strong> menempati posisi Subject/Object (akhiran: <em>-tion, -ment, -ity, -ness, -ance</em>).`,
      formula: "Adv (-ly) + Adj + Noun   |   Verb + Adv (-ly)",
      examples: [
        { en: "The volcano erupted <u>violently</u> (Adv), causing <u>massive</u> (Adj) <u>destruction</u> (Noun).", id: "'Violently' menjelaskan verb 'erupted'; 'massive' menjelaskan noun 'destruction'." }
      ],
      trap: "Kata berakhiran -ly tidak selalu adverb! Contoh: 'friendly', 'costly', 'timely', 'likely' adalah Adjective.",
      miniCheck: {
        question: "The new microscope allows researchers to observe cellular division with _____ clarity.",
        options: ["remarkably", "remarkable", "remark", "remarkableness"],
        correct: 1,
        explanation: "'Clarity' adalah Noun. Kata yang menjelaskan Noun adalah Adjective, yaitu 'remarkable'."
      }
    },
    {
      id: "inversion",
      section: "Structure",
      title: "Inversion (Pembalikan Subjek & Auxiliary)",
      level: "Lanjutan",
      summary: "Pola kalimat terbalik (Aux + S + V) setelah ekspresi negatif di awal kalimat atau pengandaian tanpa 'if'.",
      explanation: `Normalnya kalimat bahasa Inggris berpola <strong>Subject + Verb</strong>. Namun, jika kalimat diawali oleh kata/frasa bermakna negatif atau pembatas (<em>Never, Seldom, Rarely, Not only, Hardly, Only after, Little</em>), posisi <strong>Auxiliary Verb</strong> pindah ke depan Subject!<br><br>
      Begitu juga pada Conditional tanpa <em>if</em>: <em>Were I..., Had she..., Should you...</em>`,
      formula: "Negative Expression + Auxiliary (do/does/did/has/can/is) + Subject + Main Verb",
      examples: [
        { en: "<u>Never have I</u> seen such a detailed fossil.", id: "Bukan 'Never I have seen', melainkan 'Never have I seen'." },
        { en: "<u>Had the bridge been</u> reinforced, it would have survived.", id: "Pengandaian tipe 3 tanpa 'if' (dari 'If the bridge had been...')." }
      ],
      trap: "Jika kalimat aslinya tidak punya auxiliary (misalnya Simple Past 'saw'), kita WAJIB memunculkan 'did': 'Seldom did they visit...' (bukan 'Seldom visited they').",
      miniCheck: {
        question: "Not only _____ the deadline, but she also exceeded every quality benchmark.",
        options: ["she met", "did she meet", "met she", "she did meet"],
        correct: 1,
        explanation: "Kalimat diawali ekspresi negatif 'Not only', sehingga wajib terjadi inversi: Auxiliary 'did' + Subject 'she' + Verb dasar 'meet'."
      }
    },
    {
      id: "reading_main_idea",
      section: "Reading",
      title: "Main Idea & Topic Sentence Strategy",
      level: "Dasar",
      summary: "Menemukan gagasan utama bacaan tanpa harus menerjemahkan seluruh teks kata per kata.",
      explanation: `Pertanyaan seperti <em>"What is the main topic of the passage?"</em> atau <em>"The passage primarily discusses..."</em> hampir selalu muncul di soal nomor 1.<br><br>
      Strategi cepat:<br>
      1. Baca <strong>kalimat pertama setiap paragraf</strong> (Topic Sentence).<br>
      2. Cari kata kunci yang paling sering diulang.<br>
      3. Pilih jawaban yang <strong>tidak terlalu sempit</strong> (hanya bahas 1 detail) dan <strong>tidak terlalu luas</strong> (di luar konteks teks).`,
      formula: "Main Idea = Kalimat Pertama Paragraf 1 + Benang Merah Paragraf Berikutnya",
      examples: [
        { en: "If P1 introduces honeybee navigation and P2 explains sun-compass orientation, the main idea is 'how honeybees navigate'.", id: "Gabungkan topik umum P1 & detail arah P2 menjadi tema payung." }
      ],
      trap: "Jebakan klasik: pilihan jawaban yang 100% benar menurut teks, TAPI hanya disebutkan di satu kalimat kecil pada paragraf 3. Itu adalah Supporting Detail, bukan Main Idea!",
      miniCheck: {
        question: "Paragraf 1 membahas sejarah ditemukannya kaca vulkanik obsidian; Paragraf 2 membahas bagaimana manusia purba memakainya sebagai alat potong; Paragraf 3 membahas rute perdagangan obsidian. Apa Main Idea paling tepat?",
        options: [
          "Cara membuat alat potong dari batu",
          "Asal-usul, kegunaan, dan perdagangan obsidian pada masa lampau",
          "Mengapa gunung berapi menghasilkan obsidian",
          "Rute perdagangan kuno di Eropa"
        ],
        correct: 1,
        explanation: "Pilihan B merangkum ketiga paragraf secara seimbang (asal-usul, kegunaan, perdagangan), tidak terlalu sempit dan tidak melebar."
      }
    },
    {
      id: "reading_inference",
      section: "Reading",
      title: "Inference & Vocabulary in Context",
      level: "Menengah",
      summary: "Menyimpulkan informasi tersirat (implied) dan menebak arti kata akademik dari petunjuk konteks.",
      explanation: `<strong>Inference</strong> (kata kunci: <em>infer, imply, suggest, most likely</em>) menanyakan hal yang <strong>tidak ditulis secara eksplisit</strong>, tetapi pasti benar berdasarkan logika teks.<br><br>
      <strong>Vocabulary in Context</strong> menanyakan sinonim kata sulit. Jangan hanya mengandalkan arti kamus yang paling umum—masukkan pilihan jawaban ke dalam kalimat asli dan lihat apakah maknanya masuk akal!`,
      formula: "Context Clues = Contrast (although/but) | Definition (is/means) | Example (such as)",
      examples: [
        { en: "Unlike his <u>gregarious</u> sister, Marcus preferred solitary reading.", id: "Kata 'Unlike' menandakan kontras dengan 'solitary' (penyendiri), jadi 'gregarious' berarti ramah/suka bergaul." }
      ],
      trap: "Pada soal Inference, hindari pilihan yang terlalu ekstrem (menggunakan kata 'always', 'never', 'all', 'impossible') kecuali teks menyatakannya dengan tegas.",
      miniCheck: {
        question: "\"While early telegraph lines were notoriously fragile, the 1866 transatlantic cable proved remarkably resilient.\" Kata 'resilient' paling dekat maknanya dengan...",
        options: ["expensive", "durable", "complicated", "temporary"],
        correct: 1,
        explanation: "Ada kata kontras 'While' yang membandingkan 'fragile' (rapuh) dengan 'resilient'. Lawan kata rapuh adalah kuat/tahan lama ('durable')."
      }
    },
    {
      id: "listening_idioms",
      section: "Listening",
      title: "Short Conversations: Focus on the Second Speaker",
      level: "Dasar",
      summary: "Trik menangkap maksud pembicara kedua, kalimat negatif, dan ungkapan idiomatik di TOEFL Listening Part A.",
      explanation: `Pada TOEFL Listening Part A (Short Conversation), jawaban hampir selalu ada di <strong>kalimat pembicara kedua</strong>!<br><br>
      Perhatikan 3 pola utama:<br>
      1. <strong>Restatement (Parafrasa)</strong>: Jawaban benar menggunakan sinonim dari apa yang diucapkan pembicara kedua (hindari kata yang bunyinya mirip/mirip pengucapan!).<br>
      2. <strong>Negatives & Double Negatives</strong>: <em>"It's not impossible"</em> = mungkin; <em>"I couldn't agree more"</em> = sangat setuju.<br>
      3. <strong>Suggestions</strong>: <em>"Why don't we...", "How about...", "If I were you..."</em>.`,
      formula: "Fokus Pembicara ke-2 → Cari Sinonimnya (Hindari Sound-Alike Trap!)",
      examples: [
        { en: "M: Are you going to the concert? | W: I wish I could, but I'm swamped with lab reports.", id: "'Swamped' artinya sangat sibuk. Jadi wanita itu tidak bisa pergi karena tugas." }
      ],
      trap: "Sound-Alike Trap: Jika pembicara menyebut 'car', pilihan jebakan sering memakai kata 'far' atau 'card'. Pilih makna, bukan bunyi yang mirip!",
      miniCheck: {
        question: "Man: \"Did Professor Lee postpone the midterm exam?\" | Woman: \"You're telling me! I barely started reviewing chapter four.\" Apa maksud wanita itu?",
        options: [
          "Dia senang ujian ditunda karena belum selesai belajar",
          "Dia tidak tahu ujiannya ditunda",
          "Dia sudah selesai belajar bab empat",
          "Ujiannya dibatalkan selamanya"
        ],
        correct: 0,
        explanation: "Ungkapan 'You're telling me!' berarti 'Tentu saja / Saya sangat setuju (lega/kaget)', ditambah dia baru mulai mengulang bab empat—artinya penundaan itu sangat membantunya."
      }
    },
    {
      id: "listening_lectures",
      section: "Listening",
      title: "Academic Lectures: Signposting & Organization",
      level: "Menengah",
      summary: "Menangkap struktur kuliah singkat menggunakan kata penanda (signposts) seperti 'However', 'For instance', dan 'To sum up'.",
      explanation: `Dalam kuliah akademik TOEFL (Part C / iBT), dosen tidak berbicara acak. Mereka memakai <strong>Signpost Words</strong> untuk memberi tahu pendengar bagian mana yang penting:<br><br>
      • <strong>Topik Utama</strong>: <em>"Today we'll examine...", "Let's turn our attention to..."</em><br>
      • <strong>Kontras / Perubahan Arah</strong>: <em>"However...", "On the other hand...", "Actually..."</em> (sering keluar sebagai soal!)<br>
      • <strong>Contoh</strong>: <em>"For instance...", "Consider the case of..."</em>`,
      formula: "Catat: Topik Utama + Alasan/Contoh + Pengecualian (However/But)",
      examples: [
        { en: "\"Many assume bats are blind. However, most species actually have functional eyesight.\"", id: "Setelah 'However' adalah fakta inti yang sering ditanyakan." }
      ],
      trap: "Jangan terpaku mencatat semua tahun atau angka kecil; fokuslah pada hubungan sebab-akibat dan mengapa dosen menyebut sebuah contoh.",
      miniCheck: {
        question: "Jika seorang dosen berkata: \"Now, before we look at modern skyscrapers, it's crucial to understand why cast-iron frames revolutionized 19th-century architecture,\" apa fokus utama bagian berikutnya?",
        options: [
          "Desain gedung pencakar langit modern",
          "Peran rangka besi cor dalam arsitektur abad ke-19",
          "Biaya pembuatan baja di abad ke-20",
          "Daftar nama arsitek terkenal"
        ],
        correct: 1,
        explanation: "Frasa 'before we look at X, it's crucial to understand Y' menandakan dosen akan langsung membahas Y (rangka besi cor abad ke-19) terlebih dahulu."
      }
    }
  ],

  grammarBlitz: [
    // --- DASAR (8 soal) ---
    {
      id: "gb1",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      question: "The migration patterns of Arctic terns _____ been studied extensively by ornithologists over the past decade.",
      options: ["has", "have", "is", "was"],
      correct: 1,
      explanation: "Inti subjeknya adalah 'patterns' (jamak). Frasa 'of Arctic terns' adalah prepositional phrase penjelas. Karena diikuti 'been studied' (Present Perfect Passive), auxiliary jamak yang tepat adalah 'have'.",
      distractors: "'has', 'is', dan 'was' semuanya untuk subjek tunggal."
    },
    {
      id: "gb2",
      difficulty: "Dasar",
      conceptId: "clauses_connectors",
      question: "_____ the severe drought lasted nearly three years, local farmers adapted by switching to drip irrigation.",
      options: ["Despite", "Because of", "Although", "During"],
      correct: 2,
      explanation: "Bagian pertama memiliki Subject ('the severe drought') dan Verb ('lasted'), sehingga merupakan klausa lengkap. Kita membutuhkan connector klausa yang menunjukkan pertentangan: 'Although'.",
      distractors: "'Despite', 'Because of', dan 'During' adalah preposisi yang hanya bisa diikuti Noun Phrase, bukan klausa lengkap."
    },
    {
      id: "gb6",
      difficulty: "Dasar",
      conceptId: "word_form",
      question: "The archaeologist's findings provided _____ evidence that the settlement predated the Bronze Age.",
      options: ["conclude", "conclusion", "conclusive", "conclusively"],
      correct: 2,
      explanation: "Posisi kosong berada tepat sebelum Noun 'evidence'. Kita membutuhkan Adjective untuk menerangkan Noun tersebut, yaitu 'conclusive' (meyakinkan).",
      distractors: "'conclude' (Verb), 'conclusion' (Noun), dan 'conclusively' (Adverb)."
    },
    {
      id: "gb11",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      question: "Every student in the honors seminar _____ required to submit a weekly synthesis paper.",
      options: ["are", "were", "is", "have"],
      correct: 2,
      explanation: "Kata 'Every + singular noun' selalu dianggap subjek tunggal. Maka kata kerja bantu yang tepat adalah 'is'.",
      distractors: "'are', 'were', dan 'have' digunakan untuk subjek jamak."
    },
    {
      id: "gb12",
      difficulty: "Dasar",
      conceptId: "word_form",
      question: "Solar panels convert sunlight directly into _____ energy without producing greenhouse gases.",
      options: ["electric", "electricity", "electrify", "electrically"],
      correct: 0,
      explanation: "Kata 'energy' adalah Noun, sehingga di depannya dibutuhkan Adjective: 'electric' (energi listrik).",
      distractors: "'electricity' (Noun), 'electrify' (Verb), 'electrically' (Adverb)."
    },
    {
      id: "gb13",
      difficulty: "Dasar",
      conceptId: "clauses_connectors",
      question: "Marie Curie was the first woman _____ won a Nobel Prize in two different scientific fields.",
      options: ["who", "which", "whom", "whose"],
      correct: 0,
      explanation: "Kita merujuk pada orang ('the first woman') dan posisi yang kosong berfungsi sebagai Subject untuk verb 'won'. Maka relative pronoun yang tepat adalah 'who'.",
      distractors: "'which' untuk benda; 'whom' untuk objek; 'whose' untuk kepemilikan."
    },
    {
      id: "gb14",
      difficulty: "Dasar",
      conceptId: "parallelism",
      question: "The new campus shuttle is clean, quiet, and _____.",
      options: ["affordability", "affordable", "affordably", "it can be afforded"],
      correct: 1,
      explanation: "Setelah 'is', daftar sifat menggunakan Adjective: 'clean' (Adj), 'quiet' (Adj), dan 'affordable' (Adj).",
      distractors: "'affordability' (Noun), 'affordably' (Adverb), dan 'it can be afforded' (klausa penuh)."
    },
    {
      id: "gb15",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      question: "A large box of archival photographs _____ discovered in the university basement yesterday.",
      options: ["were", "was", "are", "have been"],
      correct: 1,
      explanation: "Inti subjeknya adalah 'A large box' (tunggal), bukan 'photographs' yang ada di dalam prepositional phrase 'of archival photographs'. Karena ada keterangan 'yesterday', gunakan 'was'.",
      distractors: "'were', 'are', dan 'have been' semuanya jamak."
    },

    // --- MENENGAH (8 soal) ---
    {
      id: "gb3",
      difficulty: "Menengah",
      conceptId: "parallelism",
      question: "A successful museum exhibition should be visually engaging, historically accurate, and _____.",
      options: ["educate the public", "educationally", "intellectually stimulating", "with intellectual stimulation"],
      correct: 2,
      explanation: "Struktur paralel setelah 'should be' menggunakan pola Adverb + Adjective: 'visually engaging', 'historically accurate', maka elemen ketiga harus mengikuti pola yang sama: 'intellectually stimulating'.",
      distractors: "Pilihan lain berbentuk verb, adverb tunggal, dan prepositional phrase—tidak sejajar."
    },
    {
      id: "gb5",
      difficulty: "Menengah",
      conceptId: "clauses_connectors",
      question: "Photosynthesis is the biochemical process _____ green plants convert sunlight into chemical energy.",
      options: ["which", "by which", "that it", "what"],
      correct: 1,
      explanation: "Klausa kedua ('green plants convert sunlight into chemical energy') sudah lengkap (S + V + O). Untuk menghubungkannya dengan 'process' (cara/sarana), kita butuh preposition + relative pronoun: 'by which' (melalui mana).",
      distractors: "'which' saja akan menyisakan objek menggantung; 'that it' menimbulkan double subject; 'what' tidak bisa merujuk ke noun sebelumnya."
    },
    {
      id: "gb7",
      difficulty: "Menengah",
      conceptId: "sv_agreement",
      question: "Neither the lead engineer nor the junior technicians _____ aware of the voltage fluctuation before the test.",
      options: ["was", "were", "has been", "is"],
      correct: 1,
      explanation: "Pada pasangan 'Neither A nor B', kata kerja mengikuti subjek yang paling dekat dengan verb (aturan proximity), yaitu 'the junior technicians' (jamak). Jadi pakai 'were'.",
      distractors: "'was', 'has been', dan 'is' semuanya tunggal."
    },
    {
      id: "gb9",
      difficulty: "Menengah",
      conceptId: "parallelism",
      question: "Both the speed of the processor _____ the capacity of the memory determine how smoothly the simulation runs.",
      options: ["or", "as well as", "and", "also"],
      correct: 2,
      explanation: "Pasangan tetap (correlative conjunction) untuk 'Both' adalah 'and' (Both A and B).",
      distractors: "'as well as' tidak berpasangan dengan 'both'; 'or' berpasangan dengan 'either'."
    },
    {
      id: "gb16",
      difficulty: "Menengah",
      conceptId: "clauses_connectors",
      question: "_____ the high cost of deep-sea exploration, oceanographers continue to map hydrothermal vents.",
      options: ["Although", "Even though", "Despite", "However"],
      correct: 2,
      explanation: "'the high cost of deep-sea exploration' adalah Noun Phrase (tidak ada verb). Preposisi yang tepat untuk menyatakan pertentangan sebelum Noun Phrase adalah 'Despite'.",
      distractors: "'Although' dan 'Even though' harus diikuti klausa (S+V); 'However' adalah conjunctive adverb."
    },
    {
      id: "gb17",
      difficulty: "Menengah",
      conceptId: "sv_agreement",
      question: "The senator, along with several economic advisors, _____ scheduled to address the summit tomorrow.",
      options: ["are", "is", "were", "have been"],
      correct: 1,
      explanation: "Ekspresi seperti 'along with', 'together with', 'as well as' di antara dua koma TIDAK mengubah jumlah subjek. Subjek inti tetap 'The senator' (tunggal), sehingga verb-nya 'is'.",
      distractors: "'are', 'were', dan 'have been' semuanya jamak."
    },
    {
      id: "gb18",
      difficulty: "Menengah",
      conceptId: "word_form",
      question: "The researcher presented her findings so _____ that even non-specialists understood the implications.",
      options: ["clear", "clarity", "clearly", "clarify"],
      correct: 2,
      explanation: "Kata tersebut menerangkan kata kerja 'presented' (bagaimana cara dia mempresentasikan). Maka kita butuh Adverb: 'clearly'.",
      distractors: "'clear' (Adj), 'clarity' (Noun), 'clarify' (Verb)."
    },
    {
      id: "gb19",
      difficulty: "Menengah",
      conceptId: "parallelism",
      question: "Not only did the software reduce processing time, _____ it also minimized memory consumption.",
      options: ["and", "so", "but", "yet"],
      correct: 2,
      explanation: "Pasangan tetap untuk 'Not only' adalah 'but ... also' (Not only A, but also B).",
      distractors: "'and', 'so', dan 'yet' bukan pasangan korelatif 'not only'."
    },

    // --- LANJUTAN (8 soal) ---
    {
      id: "gb4",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      question: "Rarely _____ such a rapid shift in ocean surface temperatures within a single season.",
      options: ["meteorologists have observed", "have meteorologists observed", "observed meteorologists", "did meteorologists observed"],
      correct: 1,
      explanation: "Kalimat diawali kata negatif/pembatas 'Rarely', yang memicu inversi: Auxiliary ('have') + Subject ('meteorologists') + Verb 3 ('observed').",
      distractors: "'meteorologists have observed' tidak diinversi; 'did meteorologists observed' salah karena setelah 'did' harus verb dasar ('observe')."
    },
    {
      id: "gb8",
      difficulty: "Lanjutan",
      conceptId: "clauses_connectors",
      question: "_____ in 1928 by Alexander Fleming, penicillin transformed modern medicine.",
      options: ["Discovering", "Discovered", "It was discovered", "To discover"],
      correct: 1,
      explanation: "Ini adalah Reduced Adverbial Clause (kalimat pasif yang diringkas). Bentuk lengkapnya: 'Because it was discovered in 1928...'. Karena subjek ('penicillin') dikenai aksi (ditemukan), gunakan Past Participle 'Discovered'.",
      distractors: "'Discovering' bermakna aktif (seolah penicillin yang menemukan sesuatu); 'It was discovered' membuat kalimat punya 2 klausa tanpa connector."
    },
    {
      id: "gb10",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      question: "_____ the committee approved the grant earlier, the field research could have begun in May.",
      options: ["If", "Were", "Had", "Should"],
      correct: 2,
      explanation: "Klausa utama memakai 'could have begun' (Conditional Type 3 / lampau). Bentuk inversi tanpa 'if' untuk tipe 3 adalah 'Had + Subject + V3'.",
      distractors: "'If' tidak cocok karena tidak ada 'had' setelah 'the committee'; 'Were' untuk tipe 2; 'Should' untuk tipe 1."
    },
    {
      id: "gb20",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      question: "Only after analyzing the ice cores _____ how abruptly the ancient climate had shifted.",
      options: ["scientists realized", "did scientists realize", "realized scientists", "were scientists realized"],
      correct: 1,
      explanation: "Frasa pembatas 'Only after + V-ing/Noun' di awal kalimat memicu inversi pada klausa utama! Karena tidak ada auxiliary di klausa utama Simple Past, munculkan 'did' + Subject + Verb 1: 'did scientists realize'.",
      distractors: "'scientists realized' tidak diinversi; 'were scientists realized' salah makna pasif."
    },
    {
      id: "gb21",
      difficulty: "Lanjutan",
      conceptId: "clauses_connectors",
      question: "_____ remains a subject of intense debate among paleoanthropologists.",
      options: ["That early humans migrated", "Whether early humans migrated by sea", "Early humans migrated by sea", "Because early humans migrated"],
      correct: 1,
      explanation: "Posisi sebelum verb utama 'remains' adalah posisi Subject berupa Noun Clause. 'Whether early humans migrated by sea' (Apakah manusia purba bermigrasi lewat laut) tepat secara tata bahasa dan makna ('masih menjadi perdebatan').",
      distractors: "'Early humans migrated by sea' adalah kalimat lengkap, bukan noun clause subjek; 'Because...' adalah adverb clause."
    },
    {
      id: "gb22",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      question: "_____ to encounter any turbulence, passengers are advised to keep their seatbelts fastened.",
      options: ["If the aircraft", "Should the aircraft", "Were the aircraft", "Had the aircraft"],
      correct: 1,
      explanation: "Ini adalah Conditional Type 1 tanpa 'if' (inversi untuk kemungkinan di masa depan/sekarang): 'Should + Subject + Verb 1 (to/bare infinitive)'. Di sini 'Should the aircraft (happen) to encounter...' atau pola formal 'Should + S + V'.",
      distractors: "'If the aircraft' kekurangan verb utama; 'Had' untuk tipe 3 (lampau); 'Were' untuk tipe 2 (unreal)."
    },
    {
      id: "gb23",
      difficulty: "Lanjutan",
      conceptId: "clauses_connectors",
      question: "The more deeply astronomers peer into the early universe, _____ galaxies appear to be.",
      options: ["the more compact", "more compact", "the most compact", "compactly"],
      correct: 0,
      explanation: "Ini adalah struktur Double Comparative: 'The + comparative..., the + comparative...'. Karena bagian kiri memakai 'The more deeply...', bagian kanan wajib memakai 'the more compact'.",
      distractors: "'more compact' kurang artikel 'the'; 'the most compact' adalah superlative, bukan comparative."
    },
    {
      id: "gb24",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      question: "Little _____ that the newly isolated enzyme would revolutionize genetic engineering.",
      options: ["the lab team knew", "did the lab team know", "knew the lab team", "had the lab team knew"],
      correct: 1,
      explanation: "Kata negatif 'Little' (yang berarti 'tidak sedikit pun') di awal kalimat memicu inversi: 'did + Subject + Verb dasar' → 'did the lab team know'.",
      distractors: "'the lab team knew' tidak diinversi; 'had the lab team knew' salah karena setelah 'had' harus V3 ('known')."
    }
  ],

  errorHunter: [
    // --- DASAR (6 soal) ---
    {
      id: "eh1",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      parts: [
        { text: "The", mark: null },
        { text: "number of", mark: "A" },
        { text: "graduate students enrolling in computational linguistics", mark: null },
        { text: "have", mark: "B" },
        { text: "increased", mark: "C" },
        { text: "dramatically", mark: "D" },
        { text: "since 2020.", mark: null }
      ],
      errorMark: "B",
      correction: "has",
      explanation: "Frasa 'The number of + plural noun' selalu dianggap subjek TUNGGAL (merujuk pada 'angkanya'), berbeda dengan 'A number of' (jamak). Maka 'have' harus diganti menjadi 'has'."
    },
    {
      id: "eh5",
      difficulty: "Dasar",
      conceptId: "word_form",
      parts: [
        { text: "The", mark: null },
        { text: "invent", mark: "A" },
        { text: "of the printing press", mark: null },
        { text: "enabled", mark: "B" },
        { text: "scientific ideas", mark: null },
        { text: "to spread", mark: "C" },
        { text: "across Europe", mark: null },
        { text: "rapidly.", mark: "D" }
      ],
      errorMark: "A",
      correction: "invention",
      explanation: "Setelah artikel 'The' dan sebelum 'of', kita membutuhkan Noun (kata benda), bukan Verb 'invent'. Bentuk kata benda yang tepat adalah 'invention'."
    },
    {
      id: "eh6",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      parts: [
        { text: "Each", mark: "A" },
        { text: "of the", mark: null },
        { text: "participants", mark: "B" },
        { text: "in the longitudinal study", mark: null },
        { text: "were", mark: "C" },
        { text: "asked to keep", mark: null },
        { text: "a detailed", mark: "D" },
        { text: "sleep journal.", mark: null }
      ],
      errorMark: "C",
      correction: "was",
      explanation: "Kata 'Each' selalu tunggal! Meskipun diikuti oleh 'of the participants' (jamak), kata kerjanya harus tunggal: 'was'."
    },
    {
      id: "eh9",
      difficulty: "Dasar",
      conceptId: "word_form",
      parts: [
        { text: "Public libraries", mark: null },
        { text: "provide", mark: "A" },
        { text: "free access to", mark: null },
        { text: "inform", mark: "B" },
        { text: "and digital", mark: null },
        { text: "resources", mark: "C" },
        { text: "for local", mark: null },
        { text: "residents.", mark: "D" }
      ],
      errorMark: "B",
      correction: "information",
      explanation: "Setelah preposisi 'to' dan sejajar dengan 'digital resources' (Noun), dibutuhkan Noun 'information', bukan Verb 'inform'."
    },
    {
      id: "eh10",
      difficulty: "Dasar",
      conceptId: "sv_agreement",
      parts: [
        { text: "Mathematics", mark: "A" },
        { text: "and physics", mark: null },
        { text: "is", mark: "B" },
        { text: "essential", mark: "C" },
        { text: "foundations for", mark: null },
        { text: "aerospace engineering.", mark: "D" }
      ],
      errorMark: "B",
      correction: "are",
      explanation: "Ada dua subjek yang digabungkan oleh 'and' ('Mathematics and physics'), sehingga subjek menjadi jamak dan membutuhkan verb 'are'."
    },
    {
      id: "eh11",
      difficulty: "Dasar",
      conceptId: "clauses_connectors",
      parts: [
        { text: "The museum", mark: null },
        { text: "which", mark: "A" },
        { text: "we visited", mark: "B" },
        { text: "it", mark: "C" },
        { text: "last weekend", mark: null },
        { text: "opened", mark: "D" },
        { text: "a new dinosaur wing.", mark: null }
      ],
      errorMark: "C",
      correction: "hapus 'it'",
      explanation: "Dalam adjective clause 'which we visited', kata 'which' sudah menggantikan objek ('the museum'). Menambahkan 'it' lagi adalah pengulangan objek yang salah (redundant object pronoun)."
    },

    // --- MENENGAH (6 soal) ---
    {
      id: "eh2",
      difficulty: "Menengah",
      conceptId: "word_form",
      parts: [
        { text: "Although", mark: "A" },
        { text: "the desert appears", mark: null },
        { text: "lifeless", mark: "B" },
        { text: "during the day, many nocturnal creatures", mark: null },
        { text: "active", mark: "C" },
        { text: "emerge", mark: null },
        { text: "after sunset.", mark: "D" }
      ],
      errorMark: "C",
      correction: "actively",
      explanation: "Kata 'active' (Adjective) berada sebelum kata kerja 'emerge'. Untuk menjelaskan Verb 'emerge', kita wajib memakai Adverb: 'actively'."
    },
    {
      id: "eh3",
      difficulty: "Menengah",
      conceptId: "parallelism",
      parts: [
        { text: "Marine biologists", mark: null },
        { text: "use", mark: "A" },
        { text: "sonar mapping, underwater drones, and", mark: null },
        { text: "collecting", mark: "B" },
        { text: "water samples", mark: null },
        { text: "to monitor", mark: "C" },
        { text: "coral reef", mark: "D" },
        { text: "health.", mark: null }
      ],
      errorMark: "B",
      correction: "water sample collection (atau Noun Phrase yang sejajar)",
      explanation: "Daftar objek setelah kata kerja 'use' terdiri dari Noun Phrase: 'sonar mapping' (NP), 'underwater drones' (NP), dan 'collecting water samples' (Gerund phrase). Agar sejajar sebagai daftar benda/metode, harus berbentuk Noun Phrase yang seragam."
    },
    {
      id: "eh4",
      difficulty: "Menengah",
      conceptId: "clauses_connectors",
      parts: [
        { text: "Because", mark: "A" },
        { text: "the", mark: null },
        { text: "traffic congestion", mark: "B" },
        { text: "was unusually heavy, so", mark: null },
        { text: "the keynote speaker", mark: "C" },
        { text: "arrived", mark: "D" },
        { text: "twenty minutes late.", mark: null }
      ],
      errorMark: "A",
      correction: "Hapus 'Because' (atau hapus 'so')",
      explanation: "Aturan TOEFL: jangan pernah menggabungkan 'Because ... so ...' dalam satu kalimat! Cukup gunakan satu connector saja."
    },
    {
      id: "eh7",
      difficulty: "Menengah",
      conceptId: "word_form",
      parts: [
        { text: "Despite", mark: "A" },
        { text: "its", mark: "B" },
        { text: "small size, the hummingbird has", mark: null },
        { text: "a remarkably", mark: "C" },
        { text: "high", mark: null },
        { text: "metabolize", mark: "D" },
        { text: "rate.", mark: null }
      ],
      errorMark: "D",
      correction: "metabolic",
      explanation: "Di antara 'high' (Adjective) dan 'rate' (Noun), dibutuhkan kata sifat (Adjective) 'metabolic', bukan kata kerja 'metabolize'."
    },
    {
      id: "eh12",
      difficulty: "Menengah",
      conceptId: "parallelism",
      parts: [
        { text: "To preserve", mark: "A" },
        { text: "wetlands, governments must", mark: null },
        { text: "restrict", mark: "B" },
        { text: "industrial runoff,", mark: null },
        { text: "enforcing", mark: "C" },
        { text: "zoning laws, and", mark: null },
        { text: "fund", mark: "D" },
        { text: "restoration projects.", mark: null }
      ],
      errorMark: "C",
      correction: "enforce",
      explanation: "Kata kerja setelah modal 'must' harus sejajar dalam bentuk bare infinitive: 'restrict', 'enforce' (bukan 'enforcing'), dan 'fund'."
    },
    {
      id: "eh13",
      difficulty: "Menengah",
      conceptId: "sv_agreement",
      parts: [
        { text: "A", mark: null },
        { text: "series", mark: "A" },
        { text: "of volcanic eruptions", mark: null },
        { text: "in the South Pacific", mark: "B" },
        { text: "have", mark: "C" },
        { text: "altered", mark: null },
        { text: "regional", mark: "D" },
        { text: "weather patterns.", mark: null }
      ],
      errorMark: "C",
      correction: "has",
      explanation: "Kata benda kolektif 'A series of...' dianggap subjek TUNGGAL. Maka kata kerja bantu yang benar adalah 'has', bukan 'have'."
    },

    // --- LANJUTAN (6 soal) ---
    {
      id: "eh8",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      parts: [
        { text: "Seldom", mark: "A" },
        { text: "archaeologists", mark: "B" },
        { text: "have discovered", mark: "C" },
        { text: "an intact Roman mosaic", mark: null },
        { text: "so far", mark: "D" },
        { text: "north.", mark: null }
      ],
      errorMark: "B",
      correction: "have archaeologists",
      explanation: "Karena kalimat diawali kata negatif 'Seldom', harus terjadi inversi: 'Seldom have archaeologists discovered...', bukan 'Seldom archaeologists have discovered'."
    },
    {
      id: "eh14",
      difficulty: "Lanjutan",
      conceptId: "inversion",
      parts: [
        { text: "Not until", mark: "A" },
        { text: "the late nineteenth century", mark: null },
        { text: "physicists", mark: "B" },
        { text: "understood", mark: "C" },
        { text: "the wave-particle duality", mark: null },
        { text: "of light.", mark: "D" }
      ],
      errorMark: "B",
      correction: "did physicists understand",
      explanation: "Ekspresi 'Not until + waktu' di awal kalimat memicu inversi pada klausa utama! Seharusnya 'did physicists understand', bukan 'physicists understood'."
    },
    {
      id: "eh15",
      difficulty: "Lanjutan",
      conceptId: "clauses_connectors",
      parts: [
        { text: "Locating", mark: "A" },
        { text: "along the", mark: null },
        { text: "fault line", mark: "B" },
        { text: ", the coastal city", mark: null },
        { text: "has adopted", mark: "C" },
        { text: "strict", mark: "D" },
        { text: "seismic building codes.", mark: null }
      ],
      errorMark: "A",
      correction: "Located",
      explanation: "Pada Reduced Clause di awal kalimat, subjek utamanya adalah 'the coastal city'. Kota tidak 'meletakkan' dirinya sendiri (aktif), melainkan 'terletak' (pasif: 'Located along...')."
    },
    {
      id: "eh16",
      difficulty: "Lanjutan",
      conceptId: "parallelism",
      parts: [
        { text: "The", mark: null },
        { text: "climate", mark: "A" },
        { text: "of coastal Oregon", mark: null },
        { text: "is", mark: "B" },
        { text: "much milder", mark: null },
        { text: "than", mark: "C" },
        { text: "inland Idaho.", mark: "D" }
      ],
      errorMark: "D",
      correction: "that of inland Idaho",
      explanation: "Perbandingan tidak logis (illogical comparison): kalimat membandingkan 'The climate of coastal Oregon' (iklim) dengan 'inland Idaho' (wilayah). Seharusnya 'than that of inland Idaho'."
    },
    {
      id: "eh17",
      difficulty: "Lanjutan",
      conceptId: "word_form",
      parts: [
        { text: "Alike", mark: "A" },
        { text: "most", mark: "B" },
        { text: "amphibians, salamanders", mark: null },
        { text: "require", mark: "C" },
        { text: "moist environments", mark: null },
        { text: "to survive.", mark: "D" }
      ],
      errorMark: "A",
      correction: "Like",
      explanation: "'Alike' hanya boleh diletakkan di akhir kalimat atau setelah linking verb (They look alike). Sebelum Noun ('most amphibians'), wajib memakai preposisi 'Like'."
    },
    {
      id: "eh18",
      difficulty: "Lanjutan",
      conceptId: "clauses_connectors",
      parts: [
        { text: "No matter", mark: "A" },
        { text: "how", mark: "B" },
        { text: "carefully", mark: null },
        { text: "is the experiment designed", mark: "C" },
        { text: ", measurement errors", mark: null },
        { text: "can still occur.", mark: "D" }
      ],
      errorMark: "C",
      correction: "the experiment is designed",
      explanation: "Setelah 'No matter how + Adv/Adj', urutan klausa harus normal (Subject + Verb), BUKAN bentuk tanya/inversi! Jadi seharusnya 'the experiment is designed'."
    }
  ],

  readingPassages: [
    {
      id: "rp1",
      difficulty: "Dasar",
      title: "Bioluminescence in the Deep Sea",
      topic: "Marine Biology",
      paragraphs: [
        "Beneath 200 meters of ocean water lies the mesopelagic zone, often called the twilight zone, where sunlight barely penetrates. In this perpetual dimness, roughly 76 percent of marine organisms possess the extraordinary ability to produce their own light—a chemical phenomenon known as bioluminescence. Unlike incandescent bulbs, which waste most of their energy as heat, bioluminescent reactions emit 'cold light' with nearly 100 percent efficiency.",
        "This biological glow serves multiple survival purposes. Some deep-sea anglerfish dangle a luminous lure in front of their jaws to attract unsuspecting prey. Conversely, several species of squid release clouds of glowing mucus to startle predators and mask their escape. Even more remarkable is 'counter-illumination,' a camouflage strategy in which hatchetfish emit downward light matching the faint sunlight above, effectively erasing their own silhouettes from predators lurking below.",
        "Scientists have also harnessed bioluminescent proteins, such as green fluorescent protein (GFP) originally isolated from jellyfish, as indispensable tools in medical research. By tagging specific genes with GFP, researchers can visually track cancer cell growth or neural development in living tissues without harming the organism."
      ],
      questions: [
        {
          id: "rp1_q1",
          difficulty: "Dasar",
          conceptId: "reading_main_idea",
          question: "What is the main purpose of the passage?",
          options: [
            "To explain how deep-sea fish survive extreme water pressure",
            "To describe the nature, ecological roles, and scientific uses of bioluminescence",
            "To compare incandescent bulbs with modern LED lighting",
            "To argue that jellyfish are the most important marine species"
          ],
          correct: 1,
          evidence: "P1 menjelaskan fenomena bioluminescence, P2 membahas peran ekologisnya (berburu & kamuflase), dan P3 membahas pemanfaatannya di riset medis.",
          explanation: "Pilihan B merangkum ketiga paragraf secara utuh: sifat bioluminescence (P1), peran ekologisnya (P2), dan kegunaan ilmiahnya (P3)."
        },
        {
          id: "rp1_q2",
          difficulty: "Dasar",
          conceptId: "reading_inference",
          question: "The word 'perpetual' in paragraph 1 is closest in meaning to:",
          options: ["occasional", "continuous", "artificial", "dangerous"],
          correct: 1,
          evidence: "In this perpetual dimness, roughly 76 percent of marine organisms...",
          explanation: "Di kedalaman >200m sinar matahari hampir tidak tembus, sehingga kegelapannya bersifat terus-menerus ('continuous')."
        },
        {
          id: "rp1_q3",
          difficulty: "Menengah",
          conceptId: "reading_inference",
          question: "Why do hatchetfish use 'counter-illumination'?",
          options: [
            "To lure smaller fish toward their mouths",
            "To blind predators with a sudden flash of mucus",
            "To hide their shadows from predators swimming underneath them",
            "To communicate with other hatchetfish during mating season"
          ],
          correct: 2,
          evidence: "hatchetfish emit downward light matching the faint sunlight above, effectively erasing their own silhouettes from predators lurking below.",
          explanation: "Teks menyatakan mereka memancarkan cahaya ke bawah agar siluet/bayangan mereka tersamar dari pemangsa di bawahnya."
        },
        {
          id: "rp1_q4",
          difficulty: "Menengah",
          conceptId: "reading_inference",
          question: "What can be inferred about green fluorescent protein (GFP) from paragraph 3?",
          options: [
            "It can only be studied in dead tissue samples",
            "It was originally engineered in a chemistry laboratory",
            "It allows non-invasive observation of biological processes",
            "It is exclusively used to cure deep-sea fish diseases"
          ],
          correct: 2,
          evidence: "researchers can visually track cancer cell growth or neural development in living tissues without harming the organism.",
          explanation: "Frasa 'in living tissues without harming the organism' menyiratkan pengamatan yang aman / non-invasif."
        }
      ]
    },
    {
      id: "rp2",
      difficulty: "Menengah",
      title: "The Rise of Urban Heat Islands",
      topic: "Environmental Science",
      paragraphs: [
        "Anyone who has walked from a shaded city park onto a sun-baked asphalt parking lot has felt the Urban Heat Island (UHI) effect firsthand. Metropolitan areas consistently record temperatures 1 to 3 degrees Celsius higher than surrounding rural landscapes, and on calm, clear nights, that gap can widen to as much as 12 degrees. The primary culprit is not human body heat or vehicle exhaust alone, but rather the thermal properties of urban construction materials.",
        "Dark surfaces such as asphalt roads and tar roofs absorb a large fraction of incoming solar radiation throughout the day and release it slowly after sunset. Simultaneously, dense clusters of tall buildings obstruct wind flow and trap outgoing infrared heat in narrow 'urban canyons.' In contrast, rural areas benefit from abundant vegetation, which cools the air through evapotranspiration—the process by which plants release moisture into the atmosphere.",
        "To counter rising urban temperatures, planners are increasingly adopting 'cool roofs' coated with reflective pigments, expanding tree canopies, and replacing impervious pavement with permeable surfaces that retain rainwater. Early data from cities like Los Angeles and Tokyo suggest that widespread implementation of these measures can noticeably lower peak summer temperatures and reduce air-conditioning energy demand."
      ],
      questions: [
        {
          id: "rp2_q1",
          difficulty: "Dasar",
          conceptId: "reading_main_idea",
          question: "According to the passage, what is the MAIN cause of the Urban Heat Island effect?",
          options: [
            "Exhaust fumes from heavy rush-hour traffic",
            "The heat-absorbing characteristics of city building materials",
            "Lack of wind in rural agricultural areas",
            "Excessive use of residential air conditioning"
          ],
          correct: 1,
          evidence: "The primary culprit is not human body heat or vehicle exhaust alone, but rather the thermal properties of urban construction materials.",
          explanation: "Paragraf 1 secara eksplisit menyebut 'the thermal properties of urban construction materials' sebagai penyebab utamanya."
        },
        {
          id: "rp2_q2",
          difficulty: "Menengah",
          conceptId: "reading_inference",
          question: "The word 'culprit' in paragraph 1 is closest in meaning to:",
          options: ["solution", "cause", "victim", "benefit"],
          correct: 1,
          evidence: "The primary culprit is not human body heat... but rather the thermal properties...",
          explanation: "'Culprit' secara harfiah berarti 'biang keladi/penyebab utama' dalam konteks masalah."
        },
        {
          id: "rp2_q3",
          difficulty: "Menengah",
          conceptId: "reading_inference",
          question: "Which of the following is NOT mentioned in paragraph 3 as a strategy to reduce urban heat?",
          options: [
            "Applying reflective coatings to rooftops",
            "Planting more trees in city areas",
            "Using pavement materials that let water pass through",
            "Banning private vehicles from downtown districts"
          ],
          correct: 3,
          evidence: "adopting 'cool roofs' coated with reflective pigments, expanding tree canopies, and replacing impervious pavement with permeable surfaces",
          explanation: "Soal Negative Fact (NOT mentioned): atap reflektif (A), pohon (B), dan jalan berpori (C) disebutkan, sedangkan pelarangan kendaraan pribadi (D) tidak ada di teks."
        }
      ]
    },
    {
      id: "rp3",
      difficulty: "Menengah",
      title: "The Polynesians and Wayfinding",
      topic: "Anthropology & Navigation",
      paragraphs: [
        "Long before European mariners ventured out of sight of land with magnetic compasses and sextants, Polynesian navigators crossed thousands of kilometers of open Pacific Ocean in double-hulled canoes. This feat, accomplished without written charts or metal instruments, relied on a sophisticated oral tradition known as wayfinding. Navigators memorized vast mental maps of star paths, ocean swell patterns, and seasonal wind shifts.",
        "Rather than steering toward a single fixed star—which shifts across the sky as the Earth rotates—wayfinders used a 'star compass,' tracking sequences of stars rising and setting along the horizon. When cloud cover obscured the night sky, navigators shifted their attention to the ocean itself. By feeling how trade-wind swells refracted around distant, unseen islands, an experienced wayfinder could detect land up to fifty kilometers away.",
        "Equally vital were biological clues. Certain seabirds, such as white terns and brown noddies, forage at sea by day but return to roost on land at dusk. Observing their flight direction at sunset gave sailors a reliable bearing toward nearby atolls. Modern experimental voyages, most notably the 1976 journey of the reconstructed canoe Hokule'a from Hawaii to Tahiti, decisively refuted earlier skeptics who claimed Polynesian settlement had been merely accidental."
      ],
      questions: [
        {
          id: "rp3_q1",
          difficulty: "Dasar",
          conceptId: "reading_main_idea",
          question: "What is the primary topic of the passage?",
          options: [
            "How European sailors invented the magnetic compass",
            "The traditional non-instrument navigation methods of Polynesian mariners",
            "Why seabirds migrate across the Pacific Ocean",
            "The construction materials used in double-hulled canoes"
          ],
          correct: 1,
          evidence: "crossed thousands of kilometers of open Pacific Ocean... relied on a sophisticated oral tradition known as wayfinding.",
          explanation: "Keseluruhan teks menjelaskan teknik navigasi tradisional Polinesia (wayfinding) menggunakan bintang, gelombang laut, dan burung laut."
        },
        {
          id: "rp3_q2",
          difficulty: "Menengah",
          conceptId: "reading_inference",
          question: "Why did Polynesian navigators NOT rely on a single fixed star throughout the night?",
          options: [
            "Only one star was visible in the Southern Hemisphere",
            "Stars appear to move across the sky due to Earth's rotation",
            "Single stars were too dim to see over ocean waves",
            "They preferred using magnetic compasses instead"
          ],
          correct: 1,
          evidence: "Rather than steering toward a single fixed star—which shifts across the sky as the Earth rotates—wayfinders used a 'star compass,'",
          explanation: "Teks menjelaskan bahwa satu bintang bergeser posisinya di langit seiring rotasi Bumi, sehingga mereka memakai rangkaian bintang."
        },
        {
          id: "rp3_q3",
          difficulty: "Lanjutan",
          conceptId: "reading_inference",
          question: "The word 'refuted' in paragraph 3 is closest in meaning to:",
          options: ["supported", "disproved", "ignored", "delayed"],
          correct: 1,
          evidence: "decisively refuted earlier skeptics who claimed Polynesian settlement had been merely accidental.",
          explanation: "Pelayaran Hokule'a tahun 1976 membuktikan bahwa navigasi Polinesia disengaja dan terencana, sehingga 'mematahkan/membantah' (disproved) anggapan para skeptis."
        },
        {
          id: "rp3_q4",
          difficulty: "Lanjutan",
          conceptId: "reading_inference",
          question: "What does the author imply about the 1976 voyage of the Hokule'a?",
          options: [
            "It relied on modern GPS equipment hidden on board",
            "It failed to reach Tahiti due to heavy cloud cover",
            "It demonstrated that ancient Polynesian navigation was intentional and effective",
            "It was the first time a double-hulled canoe was ever built"
          ],
          correct: 2,
          evidence: "decisively refuted earlier skeptics who claimed Polynesian settlement had been merely accidental.",
          explanation: "Karena berhasil membantah klaim bahwa migrasi Polinesia terjadi secara kebetulan ('merely accidental'), tersirat bahwa pelayaran itu membuktikan navigasi kuno memang disengaja dan efektif."
        }
      ]
    },
    {
      id: "rp4",
      difficulty: "Lanjutan",
      title: "The Paradox of Forest Fires",
      topic: "Forest Ecology",
      paragraphs: [
        "For much of the twentieth century, forest management policies in North America treated all wildfires as destructive anomalies to be extinguished immediately. While well-intentioned, decades of aggressive fire suppression inadvertently altered forest structure. Without periodic low-intensity surface fires to clear dead branches, pine needles, and dense underbrush, colossal amounts of dry fuel accumulated on the forest floor.",
        "Consequently, when a lightning strike or human spark inevitably ignited these overgrown woodlands, the resulting blazes were no longer gentle ground fires. Instead, they escalated into catastrophic 'crown fires' capable of leaping into the upper canopy and sterilizing the soil. Ecologists now recognize that many ecosystems—such as ponderosa pine forests and tallgrass prairies—evolved alongside regular fire cycles.",
        "Certain tree species even depend on heat to reproduce. The lodgepole pine, for instance, produces serotinous cones sealed tightly with resin; only the intense heat of a fire melts the resin and releases the seeds onto nutrient-rich ash. Today, land agencies increasingly use 'prescribed burns'—carefully controlled, low-intensity fires set under favorable weather conditions—to restore ecological balance and reduce the risk of megafires."
      ],
      questions: [
        {
          id: "rp4_q1",
          difficulty: "Menengah",
          conceptId: "reading_main_idea",
          question: "What is the paradox described in the passage?",
          options: [
            "Lightning causes fewer fires than human activity",
            "Trying to prevent all forest fires eventually led to much worse fires",
            "Ponderosa pines burn faster than lodgepole pines",
            "Controlled fires consume more trees than natural wildfires"
          ],
          correct: 1,
          evidence: "decades of aggressive fire suppression inadvertently altered forest structure... colossal amounts of dry fuel accumulated... escalated into catastrophic 'crown fires'",
          explanation: "Paradoksnya: kebijakan memadamkan semua kebakaran secara agresif justru menumpuk bahan bakar kering dan memicu kebakaran raksasa yang jauh lebih merusak."
        },
        {
          id: "rp4_q2",
          difficulty: "Lanjutan",
          conceptId: "reading_inference",
          question: "The word 'inadvertently' in paragraph 1 is closest in meaning to:",
          options: ["deliberately", "unintentionally", "permanently", "beneficially"],
          correct: 1,
          evidence: "While well-intentioned, decades of aggressive fire suppression inadvertently altered forest structure.",
          explanation: "Ada petunjuk 'While well-intentioned' (meski niatnya baik), dampak tersebut terjadi secara 'tidak sengaja' (unintentionally)."
        },
        {
          id: "rp4_q3",
          difficulty: "Lanjutan",
          conceptId: "reading_inference",
          question: "Why does the author mention 'lodgepole pine' in paragraph 3?",
          options: [
            "To illustrate a species that is easily destroyed by surface fires",
            "To provide an example of a plant that requires fire for reproduction",
            "To argue that resin should be harvested before prescribed burns",
            "To show why North American forests lack biodiversity"
          ],
          correct: 1,
          evidence: "Certain tree species even depend on heat to reproduce. The lodgepole pine, for instance, produces serotinous cones sealed tightly with resin",
          explanation: "Kata 'for instance' menunjukkan bahwa lodgepole pine adalah contoh spesifik untuk mendukung klaim kalimat sebelumnya tentang spesies yang bergantung pada panas api untuk bereproduksi."
        },
        {
          id: "rp4_q4",
          difficulty: "Lanjutan",
          conceptId: "reading_inference",
          question: "It can be inferred from the passage that prescribed burns are:",
          options: [
            "banned in ponderosa pine ecosystems",
            "conducted without considering weather conditions",
            "designed to mimic the beneficial role of natural surface fires",
            "intended to melt resin on all types of North American trees"
          ],
          correct: 2,
          evidence: "carefully controlled, low-intensity fires set under favorable weather conditions—to restore ecological balance and reduce the risk of megafires.",
          explanation: "Api terkendali berintensitas rendah ini meniru peran ekologis kebakaran permukaan alami untuk memulihkan keseimbangan hutan."
        }
      ]
    }
  ],

  listeningItems: [
    // --- DASAR (4 soal) ---
    {
      id: "ls1",
      difficulty: "Dasar",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Library Research",
      dialogue: [
        { speaker: "Man", voicePitch: 0.9, text: "Are you still heading to the main library to finish your history paper?" },
        { speaker: "Woman", voicePitch: 1.15, text: "I was planning to, until I saw the line at the computer lab—it stretches all the way down the hall. I think I'll just work from my dorm instead." }
      ],
      question: "What does the woman decide to do?",
      options: [
        "Wait in line at the computer lab",
        "Write her paper in her dormitory room",
        "Ask the man to borrow his laptop",
        "Postpone her history paper until tomorrow"
      ],
      correct: 1,
      explanation: "Pembicara kedua (Woman) berkata: 'I think I'll just work from my dorm instead' karena antrean di lab komputer terlalu panjang. Jadi dia memutuskan mengerjakan tugas di asramanya."
    },
    {
      id: "ls2",
      difficulty: "Dasar",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Chemistry Lab Partner",
      dialogue: [
        { speaker: "Woman", voicePitch: 1.15, text: "Did Professor Chen say our lab reports are due this Friday?" },
        { speaker: "Man", voicePitch: 0.9, text: "Actually, she pushed the deadline back to Monday because half the class is attending the science symposium." }
      ],
      question: "When are the lab reports due?",
      options: [
        "This Friday",
        "During the science symposium",
        "Next Monday",
        "They were already submitted"
      ],
      correct: 2,
      explanation: "Ungkapan 'pushed the deadline back to Monday' artinya mengundurkan tenggat waktu ke hari Senin."
    },
    {
      id: "ls3",
      difficulty: "Dasar",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Campus Cafe",
      dialogue: [
        { speaker: "Man", voicePitch: 0.9, text: "I'm thinking about dropping my statistics course. The problem sets take forever." },
        { speaker: "Woman", voicePitch: 1.15, text: "Before you do anything drastic, why not check out the free tutoring center on the second floor? It saved my grade last semester." }
      ],
      question: "What does the woman suggest the man do?",
      options: [
        "Drop the statistics course immediately",
        "Visit the campus tutoring center for help",
        "Ask the professor for fewer problem sets",
        "Retake the course next semester"
      ],
      correct: 1,
      explanation: "Frasa 'why not check out the free tutoring center...' adalah saran (suggestion) agar si pria mencoba pusat bimbingan belajar gratis terlebih dahulu sebelum memutuskan keluar dari kelas."
    },
    {
      id: "ls6",
      difficulty: "Dasar",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Bookstore Receipt",
      dialogue: [
        { speaker: "Woman", voicePitch: 1.15, text: "I bought the wrong edition of the biology textbook. Do you think the campus bookstore will let me exchange it?" },
        { speaker: "Man", voicePitch: 0.9, text: "As long as you still have the receipt and haven't opened the plastic wrap, it shouldn't be a problem at all." }
      ],
      question: "What condition does the man mention for exchanging the book?",
      options: [
        "She must pay a small restocking fee",
        "She needs to keep the receipt and leave the book sealed",
        "She has to wait until the end of the semester",
        "She must get a signature from her biology professor"
      ],
      correct: 1,
      explanation: "Pembicara kedua mensyaratkan dua hal: masih punya struk ('still have the receipt') dan plastik pembungkus belum dibuka ('haven't opened the plastic wrap' = sealed)."
    },

    // --- MENENGAH (4 soal) ---
    {
      id: "ls7",
      difficulty: "Menengah",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Art Exhibition",
      dialogue: [
        { speaker: "Man", voicePitch: 0.9, text: "Did you enjoy the student photography exhibition at the gallery?" },
        { speaker: "Woman", voicePitch: 1.15, text: "I couldn't agree more with the campus newspaper review—the lighting and composition were breathtaking." }
      ],
      question: "What does the woman mean?",
      options: [
        "She did not read the campus newspaper review",
        "She completely agrees that the exhibition was impressive",
        "She thought the gallery lighting was too dim",
        "She prefers painting over photography"
      ],
      correct: 1,
      explanation: "Ungkapan double negative 'I couldn't agree more' berarti 'Saya sangat setuju / setuju 100%'."
    },
    {
      id: "ls8",
      difficulty: "Menengah",
      type: "Short Conversation",
      conceptId: "listening_idioms",
      title: "Parking Permit",
      dialogue: [
        { speaker: "Woman", voicePitch: 1.15, text: "You're taking the bus today? I thought you just renewed your campus parking permit." },
        { speaker: "Man", voicePitch: 0.9, text: "I did, but the north garage is closed for repaving all week, and finding a spot near the engineering building is next to impossible." }
      ],
      question: "Why did the man take the bus instead of driving?",
      options: [
        "His parking permit expired last week",
        "His car is being repaired",
        "Parking near his building is unavailable or extremely difficult due to construction",
        "The bus is faster than driving on highways"
      ],
      correct: 2,
      explanation: "Si pria punya izin parkir ('I did'), tetapi garasi utara ditutup untuk pengaspalan ('closed for repaving') sehingga mencari parkir hampir mustahil ('next to impossible')."
    },
    {
      id: "ls4",
      difficulty: "Menengah",
      type: "Academic Mini-Lecture",
      conceptId: "listening_lectures",
      title: "The Wood Wide Web (Mycorrhizal Networks)",
      dialogue: [
        {
          speaker: "Professor",
          voicePitch: 0.95,
          text: "Today let's look beneath the forest floor. Most people think of trees as solitary competitors fighting for sunlight and water. However, underground, trees are connected by vast networks of microscopic fungi called mycorrhizae. Through this 'Wood Wide Web,' older, taller trees can actually transfer carbon and nutrients to shaded seedlings that don't get enough sunlight. In return, the fungi receive sugars produced by the trees through photosynthesis. It's a classic mutualistic relationship—both partners benefit."
        }
      ],
      question: "What is the main point of the professor's talk?",
      options: [
        "Trees compete aggressively and never share resources",
        "Fungi damage forest ecosystems by stealing sugars from trees",
        "Underground fungal networks allow trees and fungi to exchange resources mutually",
        "Seedlings cannot survive without direct sunlight"
      ],
      correct: 2,
      explanation: "Dosen menggunakan penanda 'However' untuk mematahkan anggapan bahwa pohon hanya bersaing, lalu menjelaskan hubungan saling menguntungkan ('mutualistic relationship') antara pohon dan jamur mycorrhizae dalam bertukar nutrisi dan gula."
    },
    {
      id: "ls9",
      difficulty: "Menengah",
      type: "Long Campus Conversation",
      conceptId: "listening_idioms",
      title: "Field Trip Sign-Up",
      dialogue: [
        { speaker: "Advisor", voicePitch: 1.1, text: "Hi Daniel, come on in. Did you want to sign up for the geology field trip to the canyon next Saturday?" },
        { speaker: "Student", voicePitch: 0.9, text: "Yes, I'd love to, though I'm worried about missing my part-time shift at the campus bookstore. Do we get back before five p.m.?" },
        { speaker: "Advisor", voicePitch: 1.1, text: "The bus departs at seven a.m. and usually returns around four-thirty. Just to be safe, I'd ask a coworker to cover the first hour of your evening shift." }
      ],
      question: "What does the advisor recommend the student do?",
      options: [
        "Skip the geology field trip to keep his job",
        "Ask a colleague to cover the start of his shift in case the bus is late",
        "Drive his own car to the canyon so he can leave early",
        "Reschedule the field trip to Sunday"
      ],
      correct: 1,
      explanation: "Pembimbing menyarankan agar mahasiswa meminta rekan kerjanya menggantikan jam awal shift sore ('ask a coworker to cover the first hour') untuk berjaga-jaga jika bus terlambat."
    },

    // --- LANJUTAN (4 soal) ---
    {
      id: "ls5",
      difficulty: "Lanjutan",
      type: "Academic Mini-Lecture",
      conceptId: "listening_lectures",
      title: "Roman Concrete Durability",
      dialogue: [
        {
          speaker: "Professor",
          voicePitch: 0.95,
          text: "Modern concrete structures often start crumbling after just fifty years, especially near seawater. Yet Roman harbors built two thousand years ago are still standing strong. Why? For a long time, researchers assumed it was simply because Romans used volcanic ash. But recent imaging revealed tiny white 'lime clasts' inside Roman concrete. When cracks form and rainwater enters, these lime clasts react with water to form calcium-rich solutions that recrystallize and literally heal the cracks automatically."
        }
      ],
      question: "According to the professor, what recent discovery explains why Roman concrete lasts so long?",
      options: [
        "Romans avoided building structures near seawater",
        "Tiny lime clasts inside the concrete react with water to seal cracks",
        "Volcanic ash prevents any cracks from ever forming",
        "Modern engineers use the exact same recipe today"
      ],
      correct: 1,
      explanation: "Perhatikan signpost 'But recent imaging revealed...': dosen menjelaskan bahwa 'lime clasts' bereaksi dengan air hujan untuk menambal retakan secara otomatis ('heal the cracks automatically')."
    },
    {
      id: "ls10",
      difficulty: "Lanjutan",
      type: "Academic Mini-Lecture",
      conceptId: "listening_lectures",
      title: "Doppler Effect in Astronomy",
      dialogue: [
        {
          speaker: "Professor",
          voicePitch: 0.95,
          text: "You've all heard an ambulance siren drop in pitch as it speeds past you—that's the Doppler effect for sound. Now, light behaves similarly. When a distant galaxy moves away from Earth, the light waves it emits get stretched toward the longer, redder end of the spectrum, a phenomenon called 'redshift.' Conversely, an object moving toward us shows 'blueshift.' By measuring redshift in the 1920s, Edwin Hubble proved that nearly all galaxies are receding from us, meaning the universe itself is expanding."
        }
      ],
      question: "Why does the professor mention an ambulance siren at the beginning of the lecture?",
      options: [
        "To explain how sound travels faster than light in space",
        "To give a familiar everyday analogy for how wave frequency changes with motion",
        "To warn students about noise pollution in astronomy labs",
        "To show why Edwin Hubble studied acoustics before astronomy"
      ],
      correct: 1,
      explanation: "Dosen memakai contoh sirene ambulans sebagai analogi sehari-hari untuk menjelaskan prinsip Efek Doppler sebelum menerapkannya pada gelombang cahaya (redshift)."
    },
    {
      id: "ls11",
      difficulty: "Lanjutan",
      type: "Academic Mini-Lecture",
      conceptId: "listening_lectures",
      title: "Behavioral Economics: Loss Aversion",
      dialogue: [
        {
          speaker: "Professor",
          voicePitch: 0.95,
          text: "Classical economics assumes humans make purely rational financial decisions. However, psychologists Daniel Kahneman and Amos Tversky demonstrated a powerful bias called 'loss aversion.' Simply put, the psychological pain of losing one hundred dollars is roughly twice as intense as the pleasure of gaining one hundred dollars. This explains why investors often hold onto losing stocks for far too long—they're desperate to avoid locking in a definite loss, even when selling would be the rational choice."
        }
      ],
      question: "According to the professor, how does loss aversion affect investors?",
      options: [
        "They sell winning stocks immediately to celebrate",
        "They feel equal emotion toward gains and losses",
        "They tend to keep declining stocks too long to avoid realizing a loss",
        "They always follow classical economic models"
      ],
      correct: 2,
      explanation: "Dosen menjelaskan bahwa rasa sakit akibat rugi 2x lebih kuat daripada senang akibat untung, sehingga investor menahan saham yang merugi terlalu lama ('hold onto losing stocks for far too long') agar tidak mengunci kerugian."
    },
    {
      id: "ls12",
      difficulty: "Lanjutan",
      type: "Academic Mini-Lecture",
      conceptId: "listening_lectures",
      title: "Gecko Adhesion Mechanism",
      dialogue: [
        {
          speaker: "Professor",
          voicePitch: 0.95,
          text: "How can a gecko dash across a smooth glass ceiling without glue or suction cups? The secret lies in millions of microscopic hairs called 'setae' on its toes, each branching into even tinier pads called 'spatulae.' These structures get so unimaginably close to the glass surface that weak intermolecular attractions—known as van der Waals forces—engage across millions of contact points at once. Yet, by simply peeling its toes at a slight angle, the gecko breaks the bond effortlessly and takes its next step."
        }
      ],
      question: "How does a gecko detach its foot from a glass surface while walking?",
      options: [
        "By secreting a water-based lubricant from its toes",
        "By turning off gravity using static electricity",
        "By tilting its toes at an angle to peel away the contact points",
        "By using tiny suction cups that pop open"
      ],
      correct: 2,
      explanation: "Di akhir kuliah ('Yet, by simply peeling its toes at a slight angle...'), dosen menjelaskan bahwa tokek melepaskan cengkeramannya dengan memiringkan/mengelupas jari kakinya pada sudut tertentu."
    }
  ]
};
