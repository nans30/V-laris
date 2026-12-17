import type { Unit } from '../types/curriculum';

export const englishUnits: Unit[] = [
  {
    id: 'en-u0',
    language: 'en',
    level: 'A1.1',
    order: 1,
    title: 'Unit 1: Sapaan Pertama & Kata Sopan',
    description: 'Mulai dari nol: menyapa, memperkenalkan nama, mengucapkan terima kasih, dan menanyakan kabar.',
    guidebook: {
      grammarFocus:
        'Gunakan "I am" (disingkat "I\'m") untuk menyebut nama, asal, atau perasaanmu. Untuk bertanya kepada orang lain, cukup balik urutannya menjadi "Are you...?".',
      culturalNote:
        'Penutur bahasa Inggris sering menyapa "How are you?" sebagai sapaan ramah, bukan pertanyaan medis mendalam. Jawaban singkat seperti "I am good, thanks!" sudah paling alami.',
      keyPhrases: [
        { phrase: 'Hello, my name is...', meaningId: 'Halo, nama saya...' },
        { phrase: 'Nice to meet you', meaningId: 'Senang berkenalan denganmu' },
        { phrase: 'Excuse me, thank you', meaningId: 'Permisi, terima kasih' },
        { phrase: 'How are you doing?', meaningId: 'Apa kabarmu?' }
      ]
    },
    lessons: [
      {
        id: 'en-u0-l1',
        unitId: 'en-u0',
        language: 'en',
        order: 1,
        title: 'Halo & Nama Saya',
        topicNote: 'Menyapa dan mengenalkan diri dalam 10 detik',
        culturalTip:
          'Di situasi santai maupun kerja, "Hi" dan "Hello" sama-sama sopan. Tambahkan "Nice to meet you" saat baru pertama kali bertemu.',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Pertemuan pertama di kelas bahasa',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Emma',
            text: 'Hello! My name is Emma.',
            translationId: 'Halo! Nama saya Emma.',
            highlightTerms: ['My name is']
          },
          {
            speaker: 'Budi',
            text: 'Hi Emma! I am Budi. Nice to meet you.',
            translationId: 'Hai Emma! Saya Budi. Senang berkenalan denganmu.',
            highlightTerms: ['I am', 'Nice to meet you']
          },
          {
            speaker: 'Emma',
            text: 'Nice to meet you too, Budi!',
            translationId: 'Senang berkenalan denganmu juga, Budi!',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'en-v-my-name-is',
            language: 'en',
            term: 'My name is',
            pronunciation: 'mai neim iz',
            contextClue: 'Diucapkan Emma tepat sebelum menyebut namanya sendiri.',
            meaningId: 'Nama saya adalah',
            exampleSentence: 'Hello, my name is Rina.',
            exampleTranslationId: 'Halo, nama saya Rina.',
            unitId: 'en-u0',
            lessonId: 'en-u0-l1'
          },
          {
            id: 'en-v-i-am',
            language: 'en',
            term: 'I am',
            pronunciation: 'ai em',
            contextClue: 'Cara lebih singkat dari "My name is" saat memperkenalkan diri.',
            meaningId: 'Saya adalah / Saya',
            exampleSentence: 'Hi, I am Andi from Jakarta.',
            exampleTranslationId: 'Hai, saya Andi dari Jakarta.',
            unitId: 'en-u0',
            lessonId: 'en-u0-l1'
          },
          {
            id: 'en-v-nice-to-meet',
            language: 'en',
            term: 'Nice to meet you',
            pronunciation: 'nais tu mit yu',
            contextClue: 'Ucapan ramah setelah seseorang menyebutkan namanya untuk pertama kali.',
            meaningId: 'Senang berkenalan denganmu',
            exampleSentence: 'Nice to meet you, Emma!',
            exampleTranslationId: 'Senang berkenalan denganmu, Emma!',
            unitId: 'en-u0',
            lessonId: 'en-u0-l1'
          }
        ],
        challenges: [
          {
            id: 'en-u0-l1-c1',
            kind: 'mcq',
            promptId: 'Jika seseorang baru memperkenalkan diri, apa arti balasan "Nice to meet you"?',
            contextSnippet: 'Budi: Hi Emma! I am Budi. Nice to meet you.',
            targetVocabId: 'en-v-nice-to-meet',
            options: [
              'Senang berkenalan denganmu',
              'Sampai jumpa besok',
              'Terima kasih banyak',
              'Di mana stasiunnya?'
            ],
            acceptedAnswers: ['Senang berkenalan denganmu'],
            naturalAnswer: 'Senang berkenalan denganmu',
            conciseExplanationId: '"Nice to meet you" selalu dipakai saat baru pertama kali bertemu seseorang.'
          },
          {
            id: 'en-u0-l1-c2',
            kind: 'build',
            promptId: 'Susun perkenalan sederhana: "Halo, nama saya Budi."',
            targetVocabId: 'en-v-my-name-is',
            wordBank: ['Hello,', 'my', 'name', 'is', 'Budi.', 'you'],
            acceptedAnswers: ['Hello, my name is Budi.', 'Hello my name is Budi'],
            naturalAnswer: 'Hello, my name is Budi.',
            conciseExplanationId: 'Gunakan "is" setelah "my name" karena subjeknya tunggal.'
          },
          {
            id: 'en-u0-l1-c3',
            kind: 'type',
            promptId: 'Lengkapi perkenalan singkat: "Saya Rina." (ketik 2 kata bahasa Inggris).',
            contextSnippet: 'Hi! _____ Rina.',
            targetVocabId: 'en-v-i-am',
            acceptedAnswers: ['I am', 'i am', "I'm", "i'm"],
            naturalAnswer: 'I am',
            conciseExplanationId: 'Baik "I am" maupun bentuk singkatnya "I\'m" sama-sama alami saat memperkenalkan diri.'
          }
        ]
      },
      {
        id: 'en-u0-l2',
        unitId: 'en-u0',
        language: 'en',
        order: 2,
        title: 'Kata Ajaib & Sopan Santun',
        topicNote: 'Permisi, tolong, terima kasih, dan sama-sama',
        culturalTip:
          'Menambahkan "please" di akhir permintaan dan "Excuse me" sebelum menyapa orang asing membuat bahasa Inggrismu langsung terdengar ramah.',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Menjatuhkan pena di perpustakaan',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Sari',
            text: 'Excuse me, you dropped your pen.',
            translationId: 'Permisi, pena Anda terjatuh.',
            highlightTerms: ['Excuse me']
          },
          {
            speaker: 'Noah',
            text: 'Oh, thank you so much!',
            translationId: 'Oh, terima kasih banyak!',
            highlightTerms: ['thank you so much']
          },
          {
            speaker: 'Sari',
            text: 'You are welcome!',
            translationId: 'Sama-sama!',
            highlightTerms: ['You are welcome']
          }
        ],
        newVocab: [
          {
            id: 'en-v-excuse-me',
            language: 'en',
            term: 'Excuse me',
            pronunciation: 'eks-kyuz mi',
            contextClue: 'Diucapkan Sari untuk menarik perhatian Noah dengan sopan.',
            meaningId: 'Permisi / maaf mengganggu',
            exampleSentence: 'Excuse me, is this seat free?',
            exampleTranslationId: 'Permisi, apakah kursi ini kosong?',
            unitId: 'en-u0',
            lessonId: 'en-u0-l2'
          },
          {
            id: 'en-v-thank-you-much',
            language: 'en',
            term: 'thank you so much',
            pronunciation: 'thengk yu sou mach',
            contextClue: 'Balasan hangat Noah setelah dibantu mengambilkan pena.',
            meaningId: 'terima kasih banyak',
            exampleSentence: 'Thank you so much for your help!',
            exampleTranslationId: 'Terima kasih banyak atas bantuanmu!',
            unitId: 'en-u0',
            lessonId: 'en-u0-l2'
          },
          {
            id: 'en-v-welcome',
            language: 'en',
            term: 'You are welcome',
            pronunciation: 'yu ar wel-kam',
            contextClue: 'Jawaban standar setelah seseorang mengucapkan terima kasih.',
            meaningId: 'Sama-sama',
            exampleSentence: 'You are welcome, anytime!',
            exampleTranslationId: 'Sama-sama, kapan saja!',
            unitId: 'en-u0',
            lessonId: 'en-u0-l2'
          }
        ],
        challenges: [
          {
            id: 'en-u0-l2-c1',
            kind: 'mcq',
            promptId: 'Kapan kamu memakai ungkapan "Excuse me"?',
            contextSnippet: 'Sari: Excuse me, you dropped your pen.',
            targetVocabId: 'en-v-excuse-me',
            options: [
              'Saat permisi menyapa atau meminta izin lewat dengan sopan',
              'Saat mengucapkan selamat tidur',
              'Saat memesan makanan penutup',
              'Saat menyebut alamat rumah'
            ],
            acceptedAnswers: ['Saat permisi menyapa atau meminta izin lewat dengan sopan'],
            naturalAnswer: 'Saat permisi menyapa atau meminta izin lewat dengan sopan',
            conciseExplanationId: 'Gunakan "Excuse me" sebelum bertanya ke orang asing, bukan "Sorry".'
          },
          {
            id: 'en-u0-l2-c2',
            kind: 'build',
            promptId: 'Susun balasan sopan: "Terima kasih banyak!"',
            targetVocabId: 'en-v-thank-you-much',
            wordBank: ['Thank', 'you', 'so', 'much!', 'please', 'welcome'],
            acceptedAnswers: ['Thank you so much!', 'Thank you so much'],
            naturalAnswer: 'Thank you so much!',
            conciseExplanationId: 'Menambahkan "so much" membuat ucapan terima kasih terasa jauh lebih hangat.'
          },
          {
            id: 'en-u0-l2-c3',
            kind: 'type',
            promptId: 'Ketik balasan "Sama-sama" dalam bahasa Inggris (3 kata).',
            contextSnippet: 'Noah: Thank you! / Sari: _____!',
            targetVocabId: 'en-v-welcome',
            acceptedAnswers: ['You are welcome', "You're welcome", 'you are welcome', "you're welcome"],
            naturalAnswer: 'You are welcome',
            conciseExplanationId: 'Dalam percakapan cepat, "You are welcome" sering disingkat menjadi "You\'re welcome".'
          }
        ]
      },
      {
        id: 'en-u0-l3',
        unitId: 'en-u0',
        language: 'en',
        order: 3,
        title: 'Kabar & Asal Kota',
        topicNote: 'Menanyakan kabar dan menyebut dari mana kamu berasal',
        culturalTip:
          'Tambahkan "and you?" setelah menjawab kabarmu supaya obrolan terus mengalir alami.',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Obrolan ringan di lobi',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Liam',
            text: 'Good morning! How are you today?',
            translationId: 'Selamat pagi! Apa kabarmu hari ini?',
            highlightTerms: ['How are you']
          },
          {
            speaker: 'Dewi',
            text: 'I am great, thanks! Where are you from?',
            translationId: 'Saya baik sekali, terima kasih! Kamu berasal dari mana?',
            highlightTerms: ['Where are you from']
          },
          {
            speaker: 'Liam',
            text: 'I am from London. I speak a little Indonesian.',
            translationId: 'Saya dari London. Saya bisa sedikit bahasa Indonesia.',
            highlightTerms: ['I am from', 'a little']
          }
        ],
        newVocab: [
          {
            id: 'en-v-how-are-you',
            language: 'en',
            term: 'How are you',
            pronunciation: 'hau ar yu',
            contextClue: 'Pertanyaan hangat Liam setelah mengucapkan selamat pagi.',
            meaningId: 'Apa kabar?',
            exampleSentence: 'Hi Maya, how are you today?',
            exampleTranslationId: 'Hai Maya, apa kabarmu hari ini?',
            unitId: 'en-u0',
            lessonId: 'en-u0-l3'
          },
          {
            id: 'en-v-where-from',
            language: 'en',
            term: 'Where are you from',
            pronunciation: 'wer ar yu from',
            contextClue: 'Ditanyakan Dewi sehingga Liam menjawab "London".',
            meaningId: 'Kamu berasal dari mana?',
            exampleSentence: 'Where are you from originally?',
            exampleTranslationId: 'Kamu aslinya berasal dari mana?',
            unitId: 'en-u0',
            lessonId: 'en-u0-l3'
          },
          {
            id: 'en-v-a-little',
            language: 'en',
            term: 'a little',
            pronunciation: 'e li-tel',
            contextClue: 'Menjelaskan kemampuan bahasa yang masih tahap awal.',
            meaningId: 'sedikit',
            exampleSentence: 'I speak a little English.',
            exampleTranslationId: 'Saya bisa sedikit bahasa Inggris.',
            unitId: 'en-u0',
            lessonId: 'en-u0-l3'
          }
        ],
        challenges: [
          {
            id: 'en-u0-l3-c1',
            kind: 'mcq',
            promptId: 'Jika seseorang bertanya "Where are you from?", jawaban mana yang tepat?',
            contextSnippet: 'Dewi: Where are you from?',
            targetVocabId: 'en-v-where-from',
            options: [
              'I am from Indonesia (Saya berasal dari Indonesia)',
              'It is two o clock (Sekarang jam dua)',
              'One coffee please (Satu kopi, ya)',
              'You are welcome (Sama-sama)'
            ],
            acceptedAnswers: ['I am from Indonesia (Saya berasal dari Indonesia)'],
            naturalAnswer: 'I am from Indonesia (Saya berasal dari Indonesia)',
            conciseExplanationId: 'Gunakan pola "I am from + nama kota/negara" untuk menjawab asalmu.'
          },
          {
            id: 'en-u0-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya bisa sedikit bahasa Inggris."',
            targetVocabId: 'en-v-a-little',
            wordBank: ['I', 'speak', 'a', 'little', 'English.', 'from'],
            acceptedAnswers: ['I speak a little English.', 'I speak a little English'],
            naturalAnswer: 'I speak a little English.',
            conciseExplanationId: 'Frasa "a little" ditaruh tepat sebelum nama bahasa.'
          },
          {
            id: 'en-u0-l3-c3',
            kind: 'type',
            promptId: 'Ketik pertanyaan "Apa kabar?" dalam bahasa Inggris (3 kata).',
            contextSnippet: 'Good morning! _____ today?',
            targetVocabId: 'en-v-how-are-you',
            acceptedAnswers: ['How are you', 'how are you'],
            naturalAnswer: 'How are you',
            conciseExplanationId: 'Ingat urutan kata tanya bahasa Inggris: "How + are + you".'
          }
        ]
      }
    ]
  },
  {
    id: 'en-u1',
    language: 'en',
    level: 'A1.2',
    order: 2,
    title: 'Unit 2: Kafe, Kenalan & Arah Kota',
    description: 'Memesan minuman dengan sopan, berbincang dengan rekan baru, dan meminta petunjuk jalan.',
    guidebook: {
      grammarFocus:
        'Untuk meminta sesuatu secara sopan di kafe atau toko, gunakan "Could I have...?" alih-alih "I want...".',
      culturalNote:
        'Di kedai kopi negara berbahasa Inggris, barista hampir selalu bertanya "For here or to go?" (minum di tempat atau dibawa pulang).',
      keyPhrases: [
        { phrase: 'Could I have an iced latte?', meaningId: 'Boleh saya pesan satu es latte?' },
        { phrase: 'To go, please', meaningId: 'Dibawa pulang, ya' },
        { phrase: 'Within walking distance', meaningId: 'Bisa ditempuh dengan jalan kaki' }
      ]
    },
    lessons: [
      {
        id: 'en-u1-l1',
        unitId: 'en-u1',
        language: 'en',
        order: 1,
        title: 'Pagi di Kedai Kopi',
        topicNote: 'Memesan minuman dengan sopan',
        culturalTip:
          'Di Inggris, "to go" juga sering disebut "takeaway". Keduanya langsung dipahami di mana pun.',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Di depan kasir kedai kopi',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Barista',
            text: 'Good morning! What can I get for you today?',
            translationId: 'Selamat pagi! Ada yang bisa saya buatkan hari ini?',
            highlightTerms: ['get for you']
          },
          {
            speaker: 'Raka',
            text: 'Hi! Could I have an iced latte, please?',
            translationId: 'Hai! Boleh saya pesan satu es latte?',
            highlightTerms: ['Could I have']
          },
          {
            speaker: 'Barista',
            text: 'Sure. Is that for here or to go?',
            translationId: 'Tentu. Diminum di sini atau dibawa pulang?',
            highlightTerms: ['to go']
          },
          {
            speaker: 'Raka',
            text: 'To go, please. Thank you!',
            translationId: 'Dibawa pulang, ya. Terima kasih!',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'en-v-could-i-have',
            language: 'en',
            term: 'Could I have',
            pronunciation: 'kud ai haev',
            contextClue: 'Diucapkan pelanggan saat memesan kopi agar terdengar sopan.',
            meaningId: 'Boleh saya minta / pesan',
            exampleSentence: 'Could I have a glass of water, please?',
            exampleTranslationId: 'Boleh saya minta segelas air putih?',
            unitId: 'en-u1',
            lessonId: 'en-u1-l1'
          },
          {
            id: 'en-v-to-go',
            language: 'en',
            term: 'to go',
            pronunciation: 'tu gou',
            contextClue: 'Lawan dari "for here" saat barista menanyakan tempat minum.',
            meaningId: 'dibawa pulang (bungkus)',
            exampleSentence: 'Two croissants to go, please.',
            exampleTranslationId: 'Dua kroisan untuk dibawa pulang, ya.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l1'
          },
          {
            id: 'en-v-get-for-you',
            language: 'en',
            term: 'get for you',
            pronunciation: 'get for yu',
            contextClue: 'Kalimat pembuka pelayan saat siap mencatat pesanan.',
            meaningId: 'siapkan / buatkan untuk Anda',
            exampleSentence: 'What can I get for you this morning?',
            exampleTranslationId: 'Apa yang bisa saya siapkan untuk Anda pagi ini?',
            unitId: 'en-u1',
            lessonId: 'en-u1-l1'
          }
        ],
        challenges: [
          {
            id: 'en-u1-l1-c1',
            kind: 'mcq',
            promptId: 'Dari dialog tadi, apa maksud pertanyaan barista "Is that for here or to go?"',
            contextSnippet: 'Barista: Sure. Is that for here or to go?',
            targetVocabId: 'en-v-to-go',
            options: [
              'Diminum di sini atau dibawa pulang?',
              'Pakai gula atau tanpa gula?',
              'Bayar tunai atau pakai kartu?',
              'Ukuran kecil atau ukuran besar?'
            ],
            acceptedAnswers: ['Diminum di sini atau dibawa pulang?'],
            naturalAnswer: 'Diminum di sini atau dibawa pulang?',
            conciseExplanationId: '"For here" berarti makan/minum di tempat, sedangkan "to go" berarti dibungkus atau dibawa pulang.'
          },
          {
            id: 'en-u1-l1-c2',
            kind: 'build',
            promptId: 'Susun kalimat sopan untuk memesan: "Boleh saya pesan satu teh hangat?"',
            targetVocabId: 'en-v-could-i-have',
            wordBank: ['Could', 'I', 'have', 'a', 'hot', 'tea,', 'please?', 'want'],
            acceptedAnswers: ['Could I have a hot tea, please?', 'Could I have a hot tea please'],
            naturalAnswer: 'Could I have a hot tea, please?',
            conciseExplanationId: 'Penutur asli lebih memilih "Could I have..." daripada "I want..." saat memesan agar terdengar ramah dan sopan.'
          },
          {
            id: 'en-u1-l1-c3',
            kind: 'type',
            promptId: 'Lengkapi jawaban agar artinya "Dibawa pulang, ya." (ketik 2 kata bahasa Inggris).',
            contextSnippet: 'Raka: _____, please.',
            targetVocabId: 'en-v-to-go',
            acceptedAnswers: ['to go', 'To go'],
            naturalAnswer: 'To go',
            conciseExplanationId: 'Gunakan frasa pendek "To go, please" untuk menjawab bahwa pesanan akan dibawa pulang.'
          }
        ]
      },
      {
        id: 'en-u1-l2',
        unitId: 'en-u1',
        language: 'en',
        order: 2,
        title: 'Kenalan dengan Rekan Baru',
        topicNote: 'Menanyakan adaptasi dan kesibukan harian',
        culturalTip:
          'Ungkapan "Pretty well" jauh lebih sering dipakai penutur asli daripada "I am fine, thank you, and you?" yang terasa kaku.',
        estimatedMinutes: 3,
        xpReward: 45,
        passageTitle: 'Obrolan singkat di ruang bersama',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Maya',
            text: 'Hey, I do not think we have met. I am Maya.',
            translationId: 'Hei, sepertinya kita belum kenalan. Saya Maya.',
            highlightTerms: ['we have met']
          },
          {
            speaker: 'Liam',
            text: 'Nice to meet you, Maya. I just moved here last week.',
            translationId: 'Senang berkenalan denganmu, Maya. Saya baru pindah ke sini minggu lalu.',
            highlightTerms: ['just moved here']
          },
          {
            speaker: 'Maya',
            text: 'Welcome! How are you settling in so far?',
            translationId: 'Selamat datang! Bagaimana adaptasimu sejauh ini?',
            highlightTerms: ['settling in']
          },
          {
            speaker: 'Liam',
            text: 'Pretty well, thanks. Everyone has been really kind.',
            translationId: 'Cukup baik, terima kasih. Semua orang sangat ramah.',
            highlightTerms: ['Pretty well']
          }
        ],
        newVocab: [
          {
            id: 'en-v-just-moved',
            language: 'en',
            term: 'just moved here',
            pronunciation: 'jast muvd hir',
            contextClue: 'Menjelaskan seseorang yang baru saja menetap di kota atau tempat baru.',
            meaningId: 'baru pindah ke sini',
            exampleSentence: 'My neighbor just moved here from Bandung.',
            exampleTranslationId: 'Tetangga saya baru pindah ke sini dari Bandung.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l2'
          },
          {
            id: 'en-v-settling-in',
            language: 'en',
            term: 'settling in',
            pronunciation: 'set-ling in',
            contextClue: 'Ditanyakan Maya untuk mengecek apakah Liam sudah nyaman di tempat barunya.',
            meaningId: 'beradaptasi / mulai merasa nyaman',
            exampleSentence: 'Are you settling in well at the new office?',
            exampleTranslationId: 'Apakah kamu sudah mulai nyaman di kantor baru?',
            unitId: 'en-u1',
            lessonId: 'en-u1-l2'
          },
          {
            id: 'en-v-pretty-well',
            language: 'en',
            term: 'Pretty well',
            pronunciation: 'pri-ti wel',
            contextClue: 'Jawaban singkat dan santai untuk pertanyaan "How are you...?".',
            meaningId: 'Cukup baik',
            exampleSentence: 'The project is going pretty well so far.',
            exampleTranslationId: 'Proyeknya berjalan cukup baik sejauh ini.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l2'
          }
        ],
        challenges: [
          {
            id: 'en-u1-l2-c1',
            kind: 'mcq',
            promptId: 'Apa arti "settling in" pada pertanyaan "How are you settling in so far?"',
            contextSnippet: 'Maya: Welcome! How are you settling in so far?',
            targetVocabId: 'en-v-settling-in',
            options: [
              'Mulai beradaptasi dan merasa nyaman',
              'Membayar tagihan bulanan',
              'Mencari kendaraan umum',
              'Mengirim surat resmi'
            ],
            acceptedAnswers: ['Mulai beradaptasi dan merasa nyaman'],
            naturalAnswer: 'Mulai beradaptasi dan merasa nyaman',
            conciseExplanationId: '"Settling in" dipakai secara alami untuk menanyakan apakah seseorang sudah betah di rumah, kota, atau kerjaan barunya.'
          },
          {
            id: 'en-u1-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya baru pindah ke sini minggu lalu."',
            targetVocabId: 'en-v-just-moved',
            wordBank: ['I', 'just', 'moved', 'here', 'last', 'week.', 'living'],
            acceptedAnswers: ['I just moved here last week.', 'I just moved here last week'],
            naturalAnswer: 'I just moved here last week.',
            conciseExplanationId: 'Kata "just" sebelum kata kerja lampau ("moved") menekankan bahwa kejadian itu baru saja berlangsung.'
          },
          {
            id: 'en-u1-l2-c3',
            kind: 'type',
            promptId: 'Jawab santai "Cukup baik, terima kasih." dengan frasa dari dialog (2 kata).',
            contextSnippet: 'Liam: _____, thanks.',
            targetVocabId: 'en-v-pretty-well',
            acceptedAnswers: ['Pretty well', 'pretty well', 'Pretty well, thanks', 'Pretty well, thanks.'],
            naturalAnswer: 'Pretty well',
            conciseExplanationId: 'Di sini "pretty" bukan berarti cantik, melainkan "cukup" atau "lumayan" dalam percakapan sehari-hari.'
          }
        ]
      },
      {
        id: 'en-u1-l3',
        unitId: 'en-u1',
        language: 'en',
        order: 3,
        title: 'Mencari Jalan di Kota',
        topicNote: 'Meminta arah tanpa canggung',
        culturalTip:
          'Penutur asli sering memakai "head straight" dan "take a left" daripada "go straight" dan "turn left".',
        estimatedMinutes: 4,
        xpReward: 50,
        passageTitle: 'Catatan singkat menuju stasiun',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Narasi',
            text: 'Excuse me, is the train station within walking distance from here?',
            translationId: 'Permisi, apakah stasiun kereta bisa ditempuh dengan jalan kaki dari sini?',
            highlightTerms: ['within walking distance']
          },
          {
            speaker: 'Warga',
            text: 'Yes, just head straight down this road and take a left at the corner.',
            translationId: 'Ya, jalan lurus saja menyusuri jalan ini lalu belok kiri di tikungan.',
            highlightTerms: ['head straight', 'take a left']
          },
          {
            speaker: 'Warga',
            text: 'You cannot miss it. It is right next to the city library.',
            translationId: 'Kamu pasti langsung melihatnya. Lokasinya persis di sebelah perpustakaan kota.',
            highlightTerms: ['cannot miss it']
          }
        ],
        newVocab: [
          {
            id: 'en-v-walking-distance',
            language: 'en',
            term: 'within walking distance',
            pronunciation: 'wi-din wo-king dis-tens',
            contextClue: 'Menanyakan apakah lokasi cukup dekat tanpa perlu naik kendaraan.',
            meaningId: 'bisa ditempuh dengan jalan kaki',
            exampleSentence: 'Our hotel is within walking distance of the beach.',
            exampleTranslationId: 'Hotel kami bisa ditempuh dengan jalan kaki ke pantai.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l3'
          },
          {
            id: 'en-v-head-straight',
            language: 'en',
            term: 'head straight',
            pronunciation: 'hed streit',
            contextClue: 'Petunjuk arah pertama sebelum belok kiri di tikungan.',
            meaningId: 'jalan lurus terus',
            exampleSentence: 'Head straight for two blocks, then stop.',
            exampleTranslationId: 'Jalan lurus sejauh dua blok, lalu berhenti.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l3'
          },
          {
            id: 'en-v-cannot-miss-it',
            language: 'en',
            term: 'cannot miss it',
            pronunciation: 'kaen-not mis it',
            contextClue: 'Meyakinkan penanya bahwa gedung stasiun sangat mudah dikenali.',
            meaningId: 'pasti langsung terlihat / tidak mungkin terlewat',
            exampleSentence: 'The cafe has a bright green door, you cannot miss it.',
            exampleTranslationId: 'Kafenya berpintu hijau terang, kamu pasti langsung melihatnya.',
            unitId: 'en-u1',
            lessonId: 'en-u1-l3'
          }
        ],
        challenges: [
          {
            id: 'en-u1-l3-c1',
            kind: 'mcq',
            promptId: 'Mengapa warga berkata "You cannot miss it"?',
            contextSnippet: 'You cannot miss it. It is right next to the city library.',
            targetVocabId: 'en-v-cannot-miss-it',
            options: [
              'Karena tempatnya sangat mencolok dan mudah ditemukan',
              'Karena keretanya akan segera berangkat',
              'Karena jalannya sedang ditutup',
              'Karena perpustakaannya sudah tutup'
            ],
            acceptedAnswers: ['Karena tempatnya sangat mencolok dan mudah ditemukan'],
            naturalAnswer: 'Karena tempatnya sangat mencolok dan mudah ditemukan',
            conciseExplanationId: '"You cannot miss it" adalah ungkapan alami yang berarti lokasi tujuan sangat jelas sehingga tidak mungkin terlewat.'
          },
          {
            id: 'en-u1-l3-c2',
            kind: 'build',
            promptId: 'Susun petunjuk arah: "Jalan lurus saja menyusuri jalan ini."',
            targetVocabId: 'en-v-head-straight',
            wordBank: ['Just', 'head', 'straight', 'down', 'this', 'road.', 'turn'],
            acceptedAnswers: ['Just head straight down this road.', 'Just head straight down this road'],
            naturalAnswer: 'Just head straight down this road.',
            conciseExplanationId: 'Kata kerja "head" sering menggantikan "go" saat memberi arah karena terdengar lebih santai dan alami.'
          },
          {
            id: 'en-u1-l3-c3',
            kind: 'type',
            promptId: 'Ketik frasa bahasa Inggris untuk "bisa ditempuh dengan jalan kaki" (3 kata).',
            contextSnippet: 'Is the market _____ from here?',
            targetVocabId: 'en-v-walking-distance',
            acceptedAnswers: ['within walking distance'],
            naturalAnswer: 'within walking distance',
            conciseExplanationId: 'Gunakan "within walking distance" untuk menanyakan atau menyatakan jarak yang cukup dekat untuk berjalan kaki.'
          }
        ]
      }
    ]
  },
  {
    id: 'en-u2',
    language: 'en',
    level: 'A2',
    order: 3,
    title: 'Unit 3: Rencana & Komunikasi Kerja',
    description: 'Mengatur jadwal pertemuan, mengajak teman akhir pekan, dan menyampaikan pendapat secara ringkas.',
    guidebook: {
      grammarFocus:
        'Gunakan phrasal verbs alami ("push back", "came up", "shows up") agar bahasamu mengalir layaknya penutur asli.',
      culturalNote:
        'Saat menunda rapat, cukup katakan "Something urgent came up" tanpa perlu menjelaskan detail pribadi yang terlalu panjang.',
      keyPhrases: [
        { phrase: 'Two thirty works for me', meaningId: 'Jam setengah tiga cocok buat saya' },
        { phrase: 'Let us play it by ear', meaningId: 'Kita lihat situasinya nanti saja' },
        { phrase: 'Overall, it feels smoother', meaningId: 'Secara keseluruhan terasa lebih lancar' }
      ]
    },
    lessons: [
      {
        id: 'en-u2-l1',
        unitId: 'en-u2',
        language: 'en',
        order: 1,
        title: 'Menggeser Jadwal Rapat',
        topicNote: 'Menawar waktu baru secara profesional',
        culturalTip:
          '"[Waktu] works for me" adalah cara ringkas dan ramah untuk menyetujui jadwal rapat.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Pesan singkat sebelum rapat siang',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Dina',
            text: 'Hi Sam, something urgent came up. Could we push our call back by thirty minutes?',
            translationId: 'Hai Sam, ada hal mendesak yang muncul. Bisakah kita mundurkan rapat kita 30 menit?',
            highlightTerms: ['came up', 'push our call back']
          },
          {
            speaker: 'Sam',
            text: 'No problem at all. Two thirty works for me.',
            translationId: 'Tidak masalah sama sekali. Jam setengah tiga cocok buat saya.',
            highlightTerms: ['works for me']
          },
          {
            speaker: 'Dina',
            text: 'Thanks for being flexible. I will send the updated link shortly.',
            translationId: 'Terima kasih sudah fleksibel. Saya kirim tautan terbarunya sebentar lagi.',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'en-v-came-up',
            language: 'en',
            term: 'came up',
            pronunciation: 'keim ap',
            contextClue: 'Alasan sopan saat ada urusan tak terduga muncul tiba-tiba.',
            meaningId: 'muncul tiba-tiba (urusan mendadak)',
            exampleSentence: 'Sorry I am late, an issue came up at the gate.',
            exampleTranslationId: 'Maaf saya terlambat, ada kendala muncul tiba-tiba di gerbang.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l1'
          },
          {
            id: 'en-v-push-back',
            language: 'en',
            term: 'push back',
            pronunciation: 'pus baek',
            contextClue: 'Mengubah jadwal dari jam 2 menjadi jam 2:30.',
            meaningId: 'memundurkan jadwal',
            exampleSentence: 'Let us push the deadline back to Friday.',
            exampleTranslationId: 'Mari kita mundurkan tenggat waktunya ke hari Jumat.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l1'
          },
          {
            id: 'en-v-works-for-me',
            language: 'en',
            term: 'works for me',
            pronunciation: 'werks for mi',
            contextClue: 'Cara ringkas menyetujui usulan jadwal dari rekan.',
            meaningId: 'cocok buat saya / saya bisa',
            exampleSentence: 'Tuesday morning works for me.',
            exampleTranslationId: 'Selasa pagi cocok buat saya.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l1'
          }
        ],
        challenges: [
          {
            id: 'en-u2-l1-c1',
            kind: 'mcq',
            promptId: 'Jika rekan berkata "Two thirty works for me", apa maksudnya?',
            contextSnippet: 'Sam: No problem at all. Two thirty works for me.',
            targetVocabId: 'en-v-works-for-me',
            options: [
              'Dia setuju dan bisa ikut rapat jam 2:30',
              'Dia baru selesai bekerja jam 2:30',
              'Dia meminta rapat dibatalkan',
              'Dia hanya bisa rapat selama 30 menit'
            ],
            acceptedAnswers: ['Dia setuju dan bisa ikut rapat jam 2:30'],
            naturalAnswer: 'Dia setuju dan bisa ikut rapat jam 2:30',
            conciseExplanationId: '"[Waktu] works for me" jauh lebih alami daripada "I agree with two thirty" saat mengatur jadwal.'
          },
          {
            id: 'en-u2-l1-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Hari Jumat cocok buat saya."',
            targetVocabId: 'en-v-works-for-me',
            wordBank: ['Friday', 'works', 'for', 'me.', 'working', 'good'],
            acceptedAnswers: ['Friday works for me.', 'Friday works for me'],
            naturalAnswer: 'Friday works for me.',
            conciseExplanationId: 'Subjek tunggal seperti "Friday" selalu diikuti kata kerja "works" dengan huruf s.'
          },
          {
            id: 'en-u2-l1-c3',
            kind: 'type',
            promptId: 'Lengkapi kalimat: "Ada urusan mendesak yang muncul tiba-tiba." (2 kata).',
            contextSnippet: 'Sorry, something urgent _____.',
            targetVocabId: 'en-v-came-up',
            acceptedAnswers: ['came up'],
            naturalAnswer: 'came up',
            conciseExplanationId: 'Frasa "something came up" dipakai saat memberi tahu ada hal mendadak tanpa perlu menjelaskan detail panjang.'
          }
        ]
      },
      {
        id: 'en-u2-l2',
        unitId: 'en-u2',
        language: 'en',
        order: 2,
        title: 'Rencana Akhir Pekan',
        topicNote: 'Mengajak teman dan memberi saran alternatif',
        culturalTip:
          'Idiom "play it by ear" awalnya berasal dari dunia musik (bermain tanpa partitur), kini berarti bersikap fleksibel sesuai keadaan.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Merencanakan perjalanan singkat',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Nadia',
            text: 'Are you up for a short hike on Saturday morning?',
            translationId: 'Kamu mau ikut jalan mendaki singkat Sabtu pagi nanti?',
            highlightTerms: ['up for']
          },
          {
            speaker: 'Tom',
            text: 'Sounds tempting, though the forecast says it might pour.',
            translationId: 'Terdengar menarik, meski prakiraan cuaca bilang mungkin hujan deras.',
            highlightTerms: ['might pour']
          },
          {
            speaker: 'Nadia',
            text: 'Fair point. Let us play it by ear and check the sky Friday night.',
            translationId: 'Masuk akal juga. Kita lihat situasinya nanti dan cek cuaca Jumat malam.',
            highlightTerms: ['play it by ear']
          }
        ],
        newVocab: [
          {
            id: 'en-v-up-for',
            language: 'en',
            term: 'up for',
            pronunciation: 'ap for',
            contextClue: 'Dipakai Nadia untuk mengajak Tom melakukan aktivitas santai.',
            meaningId: 'berminat / mau ikut',
            exampleSentence: 'Are you up for ramen after work?',
            exampleTranslationId: 'Kamu mau makan ramen sepulang kerja?',
            unitId: 'en-u2',
            lessonId: 'en-u2-l2'
          },
          {
            id: 'en-v-might-pour',
            language: 'en',
            term: 'might pour',
            pronunciation: 'mait por',
            contextClue: 'Alasan Tom ragu mendaki karena ramalan cuaca buruk.',
            meaningId: 'mungkin turun hujan deras',
            exampleSentence: 'Bring an umbrella, it might pour this afternoon.',
            exampleTranslationId: 'Bawa payung, mungkin akan hujan deras sore ini.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l2'
          },
          {
            id: 'en-v-play-by-ear',
            language: 'en',
            term: 'play it by ear',
            pronunciation: 'plei it bai ir',
            contextClue: 'Keputusan untuk tidak mengunci rencana dulu dan melihat situasi nanti.',
            meaningId: 'lihat situasi nanti (fleksibel)',
            exampleSentence: 'We do not have a strict plan, we will just play it by ear.',
            exampleTranslationId: 'Kami tidak punya jadwal ketat, kita lihat situasi nanti saja.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l2'
          }
        ],
        challenges: [
          {
            id: 'en-u2-l2-c1',
            kind: 'mcq',
            promptId: 'Apa arti "play it by ear" dalam konteks merencanakan akhir pekan?',
            contextSnippet: 'Let us play it by ear and check the sky Friday night.',
            targetVocabId: 'en-v-play-by-ear',
            options: [
              'Memutuskan sambil melihat kondisi nanti tanpa jadwal kaku',
              'Mendengarkan musik selama perjalanan',
              'Membatalkan rencana secara permanen',
              'Mengundang lebih banyak orang'
            ],
            acceptedAnswers: ['Memutuskan sambil melihat kondisi nanti tanpa jadwal kaku'],
            naturalAnswer: 'Memutuskan sambil melihat kondisi nanti tanpa jadwal kaku',
            conciseExplanationId: 'Idiom "play it by ear" sangat populer untuk mengatakan kita putuskan nanti menyesuaikan keadaan.'
          },
          {
            id: 'en-u2-l2-c2',
            kind: 'build',
            promptId: 'Susun ajakan santai: "Kamu mau ikut minum kopi nanti?"',
            targetVocabId: 'en-v-up-for',
            wordBank: ['Are', 'you', 'up', 'for', 'coffee', 'later?', 'wanting'],
            acceptedAnswers: ['Are you up for coffee later?', 'Are you up for coffee later'],
            naturalAnswer: 'Are you up for coffee later?',
            conciseExplanationId: 'Pola "Are you up for + kata benda/aktivitas?" terdengar akrab dan alami saat mengajak teman.'
          },
          {
            id: 'en-u2-l2-c3',
            kind: 'type',
            promptId: 'Ketik idiom bahasa Inggris (4 kata) yang berarti "lihat situasi nanti".',
            contextSnippet: 'Let us _____ and decide tomorrow.',
            targetVocabId: 'en-v-play-by-ear',
            acceptedAnswers: ['play it by ear'],
            naturalAnswer: 'play it by ear',
            conciseExplanationId: 'Pastikan menyertakan kata "it": "play it by ear", bukan "play by ear".'
          }
        ]
      },
      {
        id: 'en-u2-l3',
        unitId: 'en-u2',
        language: 'en',
        order: 3,
        title: 'Menyampaikan Masukan Halus',
        topicNote: 'Menyusun pendapat singkat dalam diskusi',
        culturalTip:
          'Memulai masukan dengan "Overall, ..." lalu menyebut "One minor thing..." membuat kritik terasa konstruktif.',
        estimatedMinutes: 4,
        xpReward: 60,
        passageTitle: 'Catatan ulasan desain produk',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Ulasan',
            text: 'Overall, the new checkout flow feels much smoother than before.',
            translationId: 'Secara keseluruhan, alur pembayaran baru terasa jauh lebih lancar dari sebelumnya.',
            highlightTerms: ['Overall']
          },
          {
            speaker: 'Ulasan',
            text: 'One minor thing: the shipping fee only shows up at the very end.',
            translationId: 'Satu hal kecil: ongkos kirim baru muncul di bagian paling akhir.',
            highlightTerms: ['shows up']
          },
          {
            speaker: 'Ulasan',
            text: 'If we display it earlier, buyers will know what to expect right away.',
            translationId: 'Jika kita menampilkannya lebih awal, pembeli akan langsung tahu gambarannya.',
            highlightTerms: ['right away']
          }
        ],
        newVocab: [
          {
            id: 'en-v-overall',
            language: 'en',
            term: 'Overall',
            pronunciation: 'ou-ver-ol',
            contextClue: 'Kata pembuka untuk merangkum kesan umum sebelum menyebut detail.',
            meaningId: 'Secara keseluruhan',
            exampleSentence: 'Overall, the trip was worth the long drive.',
            exampleTranslationId: 'Secara keseluruhan, perjalanan itu sepadan dengan menyetir jauh.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l3'
          },
          {
            id: 'en-v-shows-up',
            language: 'en',
            term: 'shows up',
            pronunciation: 'syous ap',
            contextClue: 'Menjelaskan kapan informasi biaya muncul di layar.',
            meaningId: 'muncul / tampil',
            exampleSentence: 'The receipt shows up in your inbox within a minute.',
            exampleTranslationId: 'Struknya muncul di kotak masuk dalam semenit.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l3'
          },
          {
            id: 'en-v-right-away',
            language: 'en',
            term: 'right away',
            pronunciation: 'rait e-wei',
            contextClue: 'Menunjukkan kecepatan pemahaman pembeli tanpa menunggu lama.',
            meaningId: 'langsung / segera',
            exampleSentence: 'I will look into this right away.',
            exampleTranslationId: 'Saya akan segera memeriksa hal ini.',
            unitId: 'en-u2',
            lessonId: 'en-u2-l3'
          }
        ],
        challenges: [
          {
            id: 'en-u2-l3-c1',
            kind: 'mcq',
            promptId: 'Apa fungsi kata "Overall" di awal ulasan tadi?',
            contextSnippet: 'Overall, the new checkout flow feels much smoother.',
            targetVocabId: 'en-v-overall',
            options: [
              'Merangkum penilaian secara keseluruhan',
              'Menolak seluruh perubahan',
              'Menunjukkan hal yang terlalu mahal',
              'Meminta perpanjangan waktu'
            ],
            acceptedAnswers: ['Merangkum penilaian secara keseluruhan'],
            naturalAnswer: 'Merangkum penilaian secara keseluruhan',
            conciseExplanationId: '"Overall" dipakai di awal kalimat untuk memberi gambaran besar sebelum masuk ke catatan rinci.'
          },
          {
            id: 'en-u2-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya akan segera membalas pesan itu."',
            targetVocabId: 'en-v-right-away',
            wordBank: ['I', 'will', 'reply', 'to', 'that', 'message', 'right', 'away.'],
            acceptedAnswers: ['I will reply to that message right away.', 'I will reply to that message right away'],
            naturalAnswer: 'I will reply to that message right away.',
            conciseExplanationId: '"Right away" terdengar lebih alami dalam percakapan sehari-hari dibandingkan kata "immediately".'
          },
          {
            id: 'en-u2-l3-c3',
            kind: 'type',
            promptId: 'Lengkapi kalimat agar berarti "Harganya baru muncul di akhir." (2 kata).',
            contextSnippet: 'The price only _____ at the end.',
            targetVocabId: 'en-v-shows-up',
            acceptedAnswers: ['shows up'],
            naturalAnswer: 'shows up',
            conciseExplanationId: 'Karena subjeknya tunggal ("the price"), kata kerjanya memakai akhiran s: "shows up".'
          }
        ]
      }
    ]
  }
];
