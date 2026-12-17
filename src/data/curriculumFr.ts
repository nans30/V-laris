import type { Unit } from '../types/curriculum';

export const frenchUnits: Unit[] = [
  {
    id: 'fr-u0',
    language: 'fr',
    level: 'A1.1',
    order: 1,
    title: 'Unit 1: Bonjour, Nama & Kata Sopan',
    description: 'Fondasi pemula bahasa Prancis: sapaan wajib "Bonjour", memperkenalkan diri, terima kasih, dan kabar harian.',
    guidebook: {
      grammarFocus:
        'Huruf konsonan terakhir di banyak kata Prancis (seperti s, t, d, p) tidak dibunyikan. Contohnya "Salut" dibaca "sa-lyu" dan "Merci beaucoup" dibaca "mer-si bo-ku".',
      culturalNote:
        'Di Prancis, selalu ucapkan "Bonjour" sebelum bertanya atau memesan ke siapa pun di toko atau kafe. Melewatkan "Bonjour" dianggap kurang sopan.',
      keyPhrases: [
        { phrase: 'Bonjour ! Je m appelle...', meaningId: 'Halo! Nama saya...' },
        { phrase: 'Merci beaucoup / De rien', meaningId: 'Terima kasih banyak / Sama-sama' },
        { phrase: 'S il vous plaît / Excusez-moi', meaningId: 'Tolong / Permisi' },
        { phrase: 'Ça va ? Très bien, merci', meaningId: 'Apa kabar? Sangat baik, terima kasih' }
      ]
    },
    lessons: [
      {
        id: 'fr-u0-l1',
        unitId: 'fr-u0',
        language: 'fr',
        order: 1,
        title: 'Bonjour & Nama Saya',
        topicNote: 'Menyapa dengan sopan dan mengenalkan nama',
        culturalTip:
          'Pakai "Bonjour" sejak pagi hingga sore, lalu "Bonsoir" saat malam. "Salut" dipakai khusus untuk teman akrab.',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Kenalan pertama di kelas Prancis',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Camille',
            text: 'Bonjour ! Je m appelle Camille.',
            translationId: 'Halo! Nama saya Camille.',
            highlightTerms: ['Bonjour', 'Je m appelle']
          },
          {
            speaker: 'Dimas',
            text: 'Bonjour Camille ! Moi, c est Dimas. Enchanté !',
            translationId: 'Halo Camille! Saya Dimas. Senang berkenalan!',
            highlightTerms: ['Enchanté']
          },
          {
            speaker: 'Camille',
            text: 'Enchantée, Dimas !',
            translationId: 'Senang berkenalan juga, Dimas!',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'fr-v-bonjour',
            language: 'fr',
            term: 'Bonjour',
            pronunciation: 'bong-zhur',
            contextClue: 'Sapaan wajib setiap kali memulai obrolan pada pagi hingga sore hari.',
            meaningId: 'Halo / Selamat pagi-siang',
            exampleSentence: 'Bonjour Madame, comment allez-vous ?',
            exampleTranslationId: 'Selamat pagi Ibu, apa kabar Anda?',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l1'
          },
          {
            id: 'fr-v-je-mappelle',
            language: 'fr',
            term: 'Je m appelle',
            pronunciation: 'zhe ma-pel',
            contextClue: 'Dipakai Camille untuk menyebutkan namanya sendiri.',
            meaningId: 'Nama saya',
            exampleSentence: 'Bonjour, je m appelle Nadia.',
            exampleTranslationId: 'Halo, nama saya Nadia.',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l1'
          },
          {
            id: 'fr-v-enchante-u0',
            language: 'fr',
            term: 'Enchanté',
            pronunciation: 'ang-shang-te',
            contextClue: 'Ucapan ramah Dimas setelah baru mengenal Camille.',
            meaningId: 'Senang berkenalan',
            exampleSentence: 'Bonjour Marc, enchanté !',
            exampleTranslationId: 'Halo Marc, senang berkenalan!',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l1'
          }
        ],
        challenges: [
          {
            id: 'fr-u0-l1-c1',
            kind: 'mcq',
            promptId: 'Kapan orang Prancis memakai sapaan "Bonjour"?',
            contextSnippet: 'Camille: Bonjour ! Je m appelle Camille.',
            targetVocabId: 'fr-v-bonjour',
            options: [
              'Sebagai sapaan sopan sejak pagi hingga sore hari',
              'Hanya saat mau tidur malam',
              'Saat meminta tagihan makanan',
              'Saat menyatakan tidak setuju'
            ],
            acceptedAnswers: ['Sebagai sapaan sopan sejak pagi hingga sore hari'],
            naturalAnswer: 'Sebagai sapaan sopan sejak pagi hingga sore hari',
            conciseExplanationId: '"Bonjour" dipakai sepanjang hari (pagi dan siang) dan wajib diucapkan sebelum bertanya kepada orang baru.'
          },
          {
            id: 'fr-u0-l1-c2',
            kind: 'build',
            promptId: 'Susun perkenalan: "Halo, nama saya Nadia."',
            targetVocabId: 'fr-v-je-mappelle',
            wordBank: ['Bonjour,', 'je', 'm', 'appelle', 'Nadia.', 'merci'],
            acceptedAnswers: ['Bonjour, je m appelle Nadia.', 'Bonjour je m appelle Nadia'],
            naturalAnswer: 'Bonjour, je m appelle Nadia.',
            conciseExplanationId: '"Je m appelle" secara harfiah berarti "saya memanggil diri saya", cara standar menyebut nama.'
          },
          {
            id: 'fr-u0-l1-c3',
            kind: 'type',
            promptId: 'Ketik kata "Senang berkenalan" dalam bahasa Prancis (1 kata).',
            contextSnippet: 'Bonjour Camille ! _____ !',
            targetVocabId: 'fr-v-enchante-u0',
            acceptedAnswers: ['Enchanté', 'enchanté', 'Enchantée', 'enchantée'],
            naturalAnswer: 'Enchanté',
            conciseExplanationId: 'Gunakan tombol aksen é di bawah kolom ketik agar ejaannya sempurna.'
          }
        ]
      },
      {
        id: 'fr-u0-l2',
        unitId: 'fr-u0',
        language: 'fr',
        order: 2,
        title: 'Merci, Tolong & Permisi',
        topicNote: 'Kata sopan inti untuk sehari-hari',
        culturalTip:
          'Pakai "S il vous plaît" untuk orang baru dan "S il te plaît" untuk teman dekat.',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Bertanya di sudut jalan',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Arif',
            text: 'Excusez-moi, le musée est par ici ?',
            translationId: 'Permisi, apakah museumnya ke arah sini?',
            highlightTerms: ['Excusez-moi']
          },
          {
            speaker: 'Warga',
            text: 'Oui, juste devant vous !',
            translationId: 'Ya, persis di depan Anda!',
            highlightTerms: []
          },
          {
            speaker: 'Arif',
            text: 'Merci beaucoup !',
            translationId: 'Terima kasih banyak!',
            highlightTerms: ['Merci beaucoup']
          },
          {
            speaker: 'Warga',
            text: 'De rien, bonne journée !',
            translationId: 'Sama-sama, semoga harimu menyenangkan!',
            highlightTerms: ['De rien']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-excusez-moi',
            language: 'fr',
            term: 'Excusez-moi',
            pronunciation: 'eks-kyu-ze mwa',
            contextClue: 'Kata sopan Arif saat hendak bertanya kepada warga lokal.',
            meaningId: 'Permisi / maaf',
            exampleSentence: 'Excusez-moi, où est la gare ?',
            exampleTranslationId: 'Permisi, di mana stasiunnya?',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l2'
          },
          {
            id: 'fr-v-merci-beaucoup',
            language: 'fr',
            term: 'Merci beaucoup',
            pronunciation: 'mer-si bo-ku',
            contextClue: 'Ucapan terima kasih lengkap setelah dibantu.',
            meaningId: 'Terima kasih banyak',
            exampleSentence: 'Merci beaucoup pour votre aide !',
            exampleTranslationId: 'Terima kasih banyak atas bantuan Anda!',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l2'
          },
          {
            id: 'fr-v-de-rien',
            language: 'fr',
            term: 'De rien',
            pronunciation: 'de ryang',
            contextClue: 'Jawaban santai warga lokal setelah Arif bilang terima kasih.',
            meaningId: 'Sama-sama (tidak masalah)',
            exampleSentence: 'Merci ! De rien !',
            exampleTranslationId: 'Terima kasih! Sama-sama!',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l2'
          }
        ],
        challenges: [
          {
            id: 'fr-u0-l2-c1',
            kind: 'mcq',
            promptId: 'Jika seseorang berkata "Merci beaucoup !", apa balasan yang paling alami?',
            contextSnippet: 'Arif: Merci beaucoup ! / Warga: De rien !',
            targetVocabId: 'fr-v-de-rien',
            options: [
              'De rien (Sama-sama)',
              'Combien coûte (Berapa harga)',
              'À droite (Ke kanan)',
              'Je me réveille (Saya bangun)'
            ],
            acceptedAnswers: ['De rien (Sama-sama)'],
            naturalAnswer: 'De rien (Sama-sama)',
            conciseExplanationId: '"De rien" secara harfiah berarti "bukan apa-apa", balasan paling umum untuk "Merci".'
          },
          {
            id: 'fr-u0-l2-c2',
            kind: 'build',
            promptId: 'Susun ucapan: "Terima kasih banyak!"',
            targetVocabId: 'fr-v-merci-beaucoup',
            wordBank: ['Merci', 'beaucoup !', 'De', 'rien'],
            acceptedAnswers: ['Merci beaucoup !', 'Merci beaucoup!'],
            naturalAnswer: 'Merci beaucoup !',
            conciseExplanationId: 'Huruf "p" di akhir "beaucoup" tidak dibaca, dilafalkan "bo-ku".'
          },
          {
            id: 'fr-u0-l2-c3',
            kind: 'type',
            promptId: 'Ketik balasan "Sama-sama" dalam bahasa Prancis (2 kata).',
            contextSnippet: 'Merci ! _____ !',
            targetVocabId: 'fr-v-de-rien',
            acceptedAnswers: ['De rien', 'de rien'],
            naturalAnswer: 'De rien',
            conciseExplanationId: 'Dua kata singkat "De rien" selalu sopan di situasi santai.'
          }
        ]
      },
      {
        id: 'fr-u0-l3',
        unitId: 'fr-u0',
        language: 'fr',
        order: 3,
        title: 'Ça va ? & Asal Negara',
        topicNote: 'Menanyakan kabar santai dan menyebut negara asal',
        culturalTip:
          'Uniknya, "Ça va ?" bisa dipakai sebagai pertanyaan ("Apa kabar?") sekaligus jawaban ("Kabar baik!") hanya dengan membedakan intonasi naik dan turun.',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Berbincang dengan teman baru',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Claire',
            text: 'Salut Fajar ! Ça va aujourd hui ?',
            translationId: 'Hai Fajar! Apa kabar hari ini?',
            highlightTerms: ['Ça va']
          },
          {
            speaker: 'Fajar',
            text: 'Ça va très bien, merci ! Je viens d Indonésie.',
            translationId: 'Kabar baik sekali, terima kasih! Saya berasal dari Indonesia.',
            highlightTerms: ['très bien', 'je viens de']
          },
          {
            speaker: 'Claire',
            text: 'Super ! Tu parles déjà bien français.',
            translationId: 'Bagus sekali! Kamu sudah pintar berbahasa Prancis.',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'fr-v-ca-va',
            language: 'fr',
            term: 'Ça va',
            pronunciation: 'sa va',
            contextClue: 'Sapaan super ringkas Claire untuk menanyakan kabar Fajar.',
            meaningId: 'Apa kabar? / Baik-baik saja',
            exampleSentence: 'Salut ! Ça va bien ?',
            exampleTranslationId: 'Hai! Kabar baik?',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l3'
          },
          {
            id: 'fr-v-tres-bien',
            language: 'fr',
            term: 'très bien',
            pronunciation: 'tre byang',
            contextClue: 'Menjelaskan bahwa kabar Fajar sedang sangat baik.',
            meaningId: 'sangat baik',
            exampleSentence: 'Je vais très bien, merci.',
            exampleTranslationId: 'Saya sangat baik, terima kasih.',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l3'
          },
          {
            id: 'fr-v-je-viens',
            language: 'fr',
            term: 'je viens de',
            pronunciation: 'zhe vyang de',
            contextClue: 'Frasa untuk menyebutkan kota atau negara asal.',
            meaningId: 'saya berasal dari',
            exampleSentence: 'Je viens de Jakarta.',
            exampleTranslationId: 'Saya berasal dari Jakarta.',
            unitId: 'fr-u0',
            lessonId: 'fr-u0-l3'
          }
        ],
        challenges: [
          {
            id: 'fr-u0-l3-c1',
            kind: 'mcq',
            promptId: 'Apa arti dialog singkat: "Ça va ?" -> "Ça va très bien, merci !" ?',
            contextSnippet: 'Claire: Ça va ? / Fajar: Ça va très bien, merci !',
            targetVocabId: 'fr-v-ca-va',
            options: [
              '"Apa kabar?" -> "Sangat baik, terima kasih!"',
              '"Jam berapa?" -> "Jam tiga sore!"',
              '"Di mana kafenya?" -> "Di sebelah kiri!"',
              '"Mau pesan apa?" -> "Satu kopi!"'
            ],
            acceptedAnswers: ['"Apa kabar?" -> "Sangat baik, terima kasih!"'],
            naturalAnswer: '"Apa kabar?" -> "Sangat baik, terima kasih!"',
            conciseExplanationId: 'Intonasi naik membuat "Ça va ?" menjadi pertanyaan, dan intonasi datar menjadikannya jawaban.'
          },
          {
            id: 'fr-u0-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya berasal dari Jakarta."',
            targetVocabId: 'fr-v-je-viens',
            wordBank: ['Je', 'viens', 'de', 'Jakarta.', 'habite', 'à'],
            acceptedAnswers: ['Je viens de Jakarta.', 'Je viens de Jakarta'],
            naturalAnswer: 'Je viens de Jakarta.',
            conciseExplanationId: 'Gunakan "de" setelah "je viens" untuk menyebut asal kota (menjadi "d\'" jika huruf berikutnya vokal).'
          },
          {
            id: 'fr-u0-l3-c3',
            kind: 'type',
            promptId: 'Ketik sapaan "Apa kabar" paling singkat bahasa Prancis (2 kata, pakai ç).',
            contextSnippet: 'Salut ! _____ ?',
            targetVocabId: 'fr-v-ca-va',
            acceptedAnswers: ['Ça va', 'ça va', 'Ca va', 'ca va'],
            naturalAnswer: 'Ça va',
            conciseExplanationId: 'Huruf "ç" (c-cédille) dibaca lembut seperti huruf "s" pada kata "sa-va".'
          }
        ]
      }
    ]
  },
  {
    id: 'fr-u1',
    language: 'fr',
    level: 'A1.2',
    order: 2,
    title: 'Unit 2: Boulangerie & Transaksi',
    description: 'Memesan roti dan kopi dengan "Je voudrais", menanyakan harga, serta membayar di toko.',
    guidebook: {
      grammarFocus:
        'Pakai bentuk sopan "Je voudrais..." (saya ingin) saat memesan, dan "Combien coûte..." untuk menanyakan harga benda tunggal.',
      culturalNote:
        'Saat keluar dari toko di Prancis, mengucapkan "Merci, bonne journée !" (terima kasih, semoga harimu menyenangkan) adalah kebiasaan ramah yang selalu dihargai.',
      keyPhrases: [
        { phrase: 'Je voudrais une baguette', meaningId: 'Saya ingin satu roti baguette' },
        { phrase: 'Combien coûte ce livre ?', meaningId: 'Berapa harga buku ini?' },
        { phrase: 'Par carte ou en espèces ?', meaningId: 'Dengan kartu atau tunai?' }
      ]
    },
    lessons: [
      {
        id: 'fr-u1-l1',
        unitId: 'fr-u1',
        language: 'fr',
        order: 1,
        title: 'Pagi di Boulangerie',
        topicNote: 'Memesan roti dan kopi dengan "Je voudrais"',
        culturalTip:
          'Di Prancis, "un café" berarti satu shot espresso; jika ingin kopi hitam lebih encer, pesan "un café allongé".',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Membeli sarapan di sudut jalan',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Vendeur',
            text: 'Bonjour ! Qu est-ce qui vous ferait plaisir ?',
            translationId: 'Selamat pagi! Anda ingin pesan apa?',
            highlightTerms: ['Bonjour']
          },
          {
            speaker: 'Sinta',
            text: 'Bonjour ! Je voudrais une baguette et un café allongé, s il vous plaît.',
            translationId: 'Selamat pagi! Saya ingin satu roti baguette dan satu kopi hitam encer, tolong.',
            highlightTerms: ['Je voudrais', 's il vous plaît']
          },
          {
            speaker: 'Vendeur',
            text: 'Très bien. Ce sera tout ?',
            translationId: 'Baik sekali. Itu saja?',
            highlightTerms: ['Ce sera tout']
          },
          {
            speaker: 'Sinta',
            text: 'Oui, merci beaucoup. Bonne journée !',
            translationId: 'Ya, terima kasih banyak. Semoga harimu menyenangkan!',
            highlightTerms: ['Bonne journée']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-je-voudrais',
            language: 'fr',
            term: 'Je voudrais',
            pronunciation: 'zhe vu-dre',
            contextClue: 'Bentuk sopan yang diucapkan Sinta saat memesan baguette dan kopi.',
            meaningId: 'Saya ingin / saya mau pesan',
            exampleSentence: 'Je voudrais un croissant, s il vous plaît.',
            exampleTranslationId: 'Saya ingin satu kroisan, tolong.',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l1'
          },
          {
            id: 'fr-v-ce-sera-tout',
            language: 'fr',
            term: 'Ce sera tout',
            pronunciation: 'se se-ra tu',
            contextClue: 'Pertanyaan kasir untuk mengecek apakah ada tambahan pesanan lagi.',
            meaningId: 'Itu saja? (tidak ada tambahan?)',
            exampleSentence: 'Un pain au chocolat. Ce sera tout ?',
            exampleTranslationId: 'Satu roti cokelat. Itu saja?',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l1'
          },
          {
            id: 'fr-v-bonne-journee',
            language: 'fr',
            term: 'Bonne journée',
            pronunciation: 'bon zhur-ne',
            contextClue: 'Ucapan perpisahan ramah saat meninggalkan toko pada siang hari.',
            meaningId: 'Semoga harimu menyenangkan',
            exampleSentence: 'Merci et bonne journée !',
            exampleTranslationId: 'Terima kasih dan semoga harimu menyenangkan!',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l1'
          }
        ],
        challenges: [
          {
            id: 'fr-u1-l1-c1',
            kind: 'mcq',
            promptId: 'Saat penjual roti bertanya "Ce sera tout ?", apa jawaban yang tepat jika tidak menambah pesanan?',
            contextSnippet: 'Vendeur: Très bien. Ce sera tout ?',
            targetVocabId: 'fr-v-ce-sera-tout',
            options: [
              'Oui, merci beaucoup (Ya, itu saja, terima kasih)',
              'Je ne sais pas (Saya tidak tahu)',
              'À gauche (Di sebelah kiri)',
              'Deux heures (Dua jam)'
            ],
            acceptedAnswers: ['Oui, merci beaucoup (Ya, itu saja, terima kasih)'],
            naturalAnswer: 'Oui, merci beaucoup (Ya, itu saja, terima kasih)',
            conciseExplanationId: '"Ce sera tout ?" berarti "Apakah itu saja?", jadi cukup dijawab "Oui, merci" bila pesanan sudah lengkap.'
          },
          {
            id: 'fr-u1-l1-c2',
            kind: 'build',
            promptId: 'Susun kalimat sopan: "Saya ingin satu kroisan, tolong."',
            targetVocabId: 'fr-v-je-voudrais',
            wordBank: ['Je', 'voudrais', 'un', 'croissant,', 's il', 'vous', 'plaît.', 'veux'],
            acceptedAnswers: ['Je voudrais un croissant, s il vous plaît.', 'Je voudrais un croissant s il vous plaît'],
            naturalAnswer: 'Je voudrais un croissant, s il vous plaît.',
            conciseExplanationId: 'Gunakan "Je voudrais" bukan "Je veux" agar pesanan terdengar halus dan sopan di Prancis.'
          },
          {
            id: 'fr-u1-l1-c3',
            kind: 'type',
            promptId: 'Ketik ucapan perpisahan siang hari: "Semoga harimu menyenangkan" (2 kata).',
            contextSnippet: 'Merci beaucoup. _____ !',
            targetVocabId: 'fr-v-bonne-journee',
            acceptedAnswers: ['Bonne journée', 'bonne journée'],
            naturalAnswer: 'Bonne journée',
            conciseExplanationId: '"Bonjour" dipakai saat datang, sementara "Bonne journée" dipakai saat berpamitan.'
          }
        ]
      },
      {
        id: 'fr-u1-l2',
        unitId: 'fr-u1',
        language: 'fr',
        order: 2,
        title: 'Menanyakan Harga & Membayar',
        topicNote: 'Bertransaksi di toko buku lokal',
        culturalTip:
          'Di Prancis, kasir hampir selalu menyebut uang tunai sebagai "en espèces", bukan "en cash".',
        estimatedMinutes: 3,
        xpReward: 45,
        passageTitle: 'Di kasir toko buku kecil',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Pembeli',
            text: 'Excusez-moi, combien coûte ce carnet ?',
            translationId: 'Permisi, berapa harga buku catatan ini?',
            highlightTerms: ['combien coûte']
          },
          {
            speaker: 'Kasir',
            text: 'Il coûte douze euros. Vous réglez par carte ou en espèces ?',
            translationId: 'Harganya dua belas euro. Anda bayar dengan kartu atau tunai?',
            highlightTerms: ['en espèces']
          },
          {
            speaker: 'Pembeli',
            text: 'Par carte, s il vous plaît. Je peux avoir le ticket ?',
            translationId: 'Dengan kartu, tolong. Boleh saya minta struknya?',
            highlightTerms: ['le ticket']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-combien-coute',
            language: 'fr',
            term: 'combien coûte',
            pronunciation: 'kom-byang kut',
            contextClue: 'Pertanyaan langsung untuk mengetahui harga satu benda.',
            meaningId: 'berapa harga',
            exampleSentence: 'Combien coûte ce livre ?',
            exampleTranslationId: 'Berapa harga buku ini?',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
          },
          {
            id: 'fr-v-en-especes',
            language: 'fr',
            term: 'en espèces',
            pronunciation: 'ang nes-pes',
            contextClue: 'Pilihan pembayaran lawan dari "par carte" (dengan kartu).',
            meaningId: 'secara tunai',
            exampleSentence: 'Je préfère payer en espèces.',
            exampleTranslationId: 'Saya lebih suka membayar tunai.',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
          },
          {
            id: 'fr-v-le-ticket',
            language: 'fr',
            term: 'le ticket',
            pronunciation: 'le ti-ke',
            contextClue: 'Kertas bukti transaksi yang diminta pembeli di kasir.',
            meaningId: 'struk belanja',
            exampleSentence: 'Vous voulez le ticket ?',
            exampleTranslationId: 'Apakah Anda ingin struknya?',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
          }
        ],
        challenges: [
          {
            id: 'fr-u1-l2-c1',
            kind: 'mcq',
            promptId: 'Jika kasir bertanya "Par carte ou en espèces ?", apa arti "en espèces"?',
            contextSnippet: 'Vous réglez par carte ou en espèces ?',
            targetVocabId: 'fr-v-en-especes',
            options: [
              'Dengan uang tunai',
              'Dengan cicilan',
              'Dengan kupon diskon',
              'Dengan transfer bank'
            ],
            acceptedAnswers: ['Dengan uang tunai'],
            naturalAnswer: 'Dengan uang tunai',
            conciseExplanationId: 'Di Prancis, kasir hampir selalu menyebut uang tunai dengan frasa "en espèces" bukan "en cash".'
          },
          {
            id: 'fr-u1-l2-c2',
            kind: 'build',
            promptId: 'Susun pertanyaan: "Berapa harga buku ini?"',
            targetVocabId: 'fr-v-combien-coute',
            wordBank: ['Combien', 'coûte', 'ce', 'livre ?', 'euros', 'est'],
            acceptedAnswers: ['Combien coûte ce livre ?', 'Combien coûte ce livre?'],
            naturalAnswer: 'Combien coûte ce livre ?',
            conciseExplanationId: 'Pola "Combien coûte + benda tunggal?" adalah cara paling jelas menanyakan harga di toko.'
          },
          {
            id: 'fr-u1-l2-c3',
            kind: 'type',
            promptId: 'Ketik frasa Prancis untuk "berapa harga" (2 kata).',
            contextSnippet: 'Excusez-moi, _____ ce café ?',
            targetVocabId: 'fr-v-combien-coute',
            acceptedAnswers: ['combien coûte', 'Combien coûte'],
            naturalAnswer: 'combien coûte',
            conciseExplanationId: 'Jangan lupa huruf û pada "coûte" (bisa diklik dari tombol bantu di bawah input).'
          }
        ]
      },
      {
        id: 'fr-u1-l3',
        unitId: 'fr-u1',
        language: 'fr',
        order: 3,
        title: 'Mencari Stasiun Metro',
        topicNote: 'Memahami arah lurus, kiri, dan kanan',
        culturalTip:
          'Bedakan "tout droit" (lurus terus, tanpa huruf e) dengan "à droite" (ke kanan, berakhiran e).',
        estimatedMinutes: 4,
        xpReward: 50,
        passageTitle: 'Bertanya arah di dekat taman',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Turis',
            text: 'Pardon, pour aller à la station de métro, s il vous plaît ?',
            translationId: 'Permisi, bagaimana arah menuju stasiun metro?',
            highlightTerms: ['pour aller à']
          },
          {
            speaker: 'Warga',
            text: 'Continuez tout droit pendant cinq minutes, puis tournez à droite.',
            translationId: 'Jalan lurus terus selama lima menit, lalu belok kanan.',
            highlightTerms: ['tout droit', 'tournez à droite']
          },
          {
            speaker: 'Warga',
            text: 'La station est juste en face de la pharmacie.',
            translationId: 'Stasiunnya persis di seberang apotek.',
            highlightTerms: ['en face de']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-tout-droit',
            language: 'fr',
            term: 'tout droit',
            pronunciation: 'tu drwa',
            contextClue: 'Arah berjalan selama lima menit sebelum belok.',
            meaningId: 'lurus terus',
            exampleSentence: 'Allez tout droit jusqu au pont.',
            exampleTranslationId: 'Jalan lurus terus sampai jembatan.',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l3'
          },
          {
            id: 'fr-v-a-droite',
            language: 'fr',
            term: 'à droite',
            pronunciation: 'a drwat',
            contextClue: 'Arah belokan setelah berjalan lima menit.',
            meaningId: 'ke kanan',
            exampleSentence: 'Prenez la première rue à droite.',
            exampleTranslationId: 'Ambil jalan pertama ke kanan.',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l3'
          },
          {
            id: 'fr-v-en-face',
            language: 'fr',
            term: 'en face de',
            pronunciation: 'ang fas de',
            contextClue: 'Letak stasiun metro terhadap apotek di seberang jalan.',
            meaningId: 'di seberang / berhadapan dengan',
            exampleSentence: 'Le café est en face de l hôtel.',
            exampleTranslationId: 'Kafenya ada di seberang hotel.',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l3'
          }
        ],
        challenges: [
          {
            id: 'fr-u1-l3-c1',
            kind: 'mcq',
            promptId: 'Di mana letak stasiun pada kalimat "La station est juste en face de la pharmacie" ?',
            contextSnippet: 'La station est juste en face de la pharmacie.',
            targetVocabId: 'fr-v-en-face',
            options: [
              'Persis di seberang apotek',
              'Di belakang apotek',
              'Di dalam gedung apotek',
              'Dua blok setelah apotek'
            ],
            acceptedAnswers: ['Persis di seberang apotek'],
            naturalAnswer: 'Persis di seberang apotek',
            conciseExplanationId: '"En face de" berarti berhadapan langsung di seberang suatu tempat.'
          },
          {
            id: 'fr-u1-l3-c2',
            kind: 'build',
            promptId: 'Susun petunjuk: "Jalan lurus terus, lalu belok kanan."',
            targetVocabId: 'fr-v-tout-droit',
            wordBank: ['Continuez', 'tout', 'droit,', 'puis', 'tournez', 'à', 'droite.', 'gauche'],
            acceptedAnswers: ['Continuez tout droit, puis tournez à droite.', 'Continuez tout droit puis tournez à droite'],
            naturalAnswer: 'Continuez tout droit, puis tournez à droite.',
            conciseExplanationId: 'Hati-hati membedakan "tout droit" (lurus terus, tanpa huruf e) dengan "à droite" (ke kanan, pakai e).'
          },
          {
            id: 'fr-u1-l3-c3',
            kind: 'type',
            promptId: 'Ketik frasa bahasa Prancis untuk "lurus terus" (2 kata).',
            contextSnippet: 'Continuez _____ pendant cinq minutes.',
            targetVocabId: 'fr-v-tout-droit',
            acceptedAnswers: ['tout droit'],
            naturalAnswer: 'tout droit',
            conciseExplanationId: 'Meski mirip kata "droite" (kanan), "tout droit" selalu berarti lurus terus ke depan.'
          }
        ]
      }
    ]
  },
  {
    id: 'fr-u2',
    language: 'fr',
    level: 'A2',
    order: 3,
    title: 'Unit 3: Rutinitas & Janji Bertemu',
    description: 'Menceritakan kebiasaan harian dengan alami, mengajak teman minum kopi, dan menyepakati jadwal.',
    guidebook: {
      grammarFocus:
        'Dalam percakapan sehari-hari, kata ganti "on" (kita) jauh lebih populer dibanding "nous", dan selalu memakai konjugasi yang sama dengan "il/elle".',
      culturalNote:
        '"Ça te dit de...?" adalah ungkapan paling akrab di Prancis untuk mengajak teman melakukan aktivitas santai.',
      keyPhrases: [
        { phrase: 'D habitude, je me réveille à sept heures', meaningId: 'Biasanya saya bangun jam tujuh' },
        { phrase: 'Ça te dit de prendre un café ?', meaningId: 'Kamu mau minum kopi bareng?' },
        { phrase: 'On se retrouve devant la librairie', meaningId: 'Kita ketemu di depan toko buku' }
      ]
    },
    lessons: [
      {
        id: 'fr-u2-l1',
        unitId: 'fr-u2',
        language: 'fr',
        order: 1,
        title: 'Rutinitas Pagi di Rumah',
        topicNote: 'Menceritakan kebiasaan singkat dengan "d habitude"',
        culturalTip:
          'Gunakan "avant de + kata kerja dasar" (sebelum melakukan...) untuk merangkai urutan kegiatan pagi.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Catatan rutinitas harian',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Catatan',
            text: 'D habitude, je me réveille à sept heures et je prépare du thé.',
            translationId: 'Biasanya, saya bangun jam tujuh dan menyeduh teh.',
            highlightTerms: ['D habitude', 'je me réveille']
          },
          {
            speaker: 'Catatan',
            text: 'Ensuite, je lis les actualités pendant vingt minutes avant de travailler.',
            translationId: 'Setelah itu, saya membaca berita selama dua puluh menit sebelum bekerja.',
            highlightTerms: ['avant de']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-d-habitude',
            language: 'fr',
            term: 'D habitude',
            pronunciation: 'da-bi-tyud',
            contextClue: 'Pembuka kalimat untuk menceritakan rutinitas yang sering dilakukan.',
            meaningId: 'Biasanya',
            exampleSentence: 'D habitude, je rentre vers dix-huit heures.',
            exampleTranslationId: 'Biasanya saya pulang sekitar jam enam sore.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
          },
          {
            id: 'fr-v-reveille',
            language: 'fr',
            term: 'je me réveille',
            pronunciation: 'zhe me re-vei',
            contextClue: 'Aktivitas pertama yang dilakukan jam tujuh pagi.',
            meaningId: 'saya bangun tidur',
            exampleSentence: 'Le dimanche, je me réveille plus tard.',
            exampleTranslationId: 'Hari Minggu saya bangun lebih siang.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
          },
          {
            id: 'fr-v-avant-de',
            language: 'fr',
            term: 'avant de',
            pronunciation: 'a-vang de',
            contextClue: 'Menghubungkan aktivitas membaca berita dengan mulai bekerja.',
            meaningId: 'sebelum (melakukan sesuatu)',
            exampleSentence: 'Je vérifie mes notes avant de partir.',
            exampleTranslationId: 'Saya memeriksa catatan sebelum berangkat.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l1-c1',
            kind: 'mcq',
            promptId: 'Apa arti "avant de travailler" di akhir paragraf tadi?',
            contextSnippet: 'Je lis les actualités pendant vingt minutes avant de travailler.',
            targetVocabId: 'fr-v-avant-de',
            options: [
              'Sebelum mulai bekerja',
              'Sesudah selesai bekerja',
              'Selama berada di tempat kerja',
              'Tanpa perlu bekerja'
            ],
            acceptedAnswers: ['Sebelum mulai bekerja'],
            naturalAnswer: 'Sebelum mulai bekerja',
            conciseExplanationId: '"Avant de" selalu diikuti kata kerja bentuk dasar (infinitif) seperti "travailler" atau "partir".'
          },
          {
            id: 'fr-u2-l1-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Biasanya saya minum teh sebelum bekerja."',
            targetVocabId: 'fr-v-d-habitude',
            wordBank: ['D habitude,', 'je', 'bois', 'du', 'thé', 'avant', 'de', 'travailler.'],
            acceptedAnswers: ['D habitude, je bois du thé avant de travailler.', 'D habitude je bois du thé avant de travailler'],
            naturalAnswer: 'D habitude, je bois du thé avant de travailler.',
            conciseExplanationId: 'Meletakkan "D habitude" di awal kalimat membuat cerita rutinitas terdengar mengalir seperti penutur asli.'
          },
          {
            id: 'fr-u2-l1-c3',
            kind: 'type',
            promptId: 'Ketik kata Prancis untuk "sebelum" diikuti preposisi (2 kata).',
            contextSnippet: 'Je bois un verre d eau _____ dormir.',
            targetVocabId: 'fr-v-avant-de',
            acceptedAnswers: ['avant de'],
            naturalAnswer: 'avant de',
            conciseExplanationId: 'Jika diikuti kata kerja (seperti "dormir"), jangan lupa menyertakan "de" setelah "avant".'
          }
        ]
      },
      {
        id: 'fr-u2-l2',
        unitId: 'fr-u2',
        language: 'fr',
        order: 2,
        title: 'Membuat Janji di Kafe',
        topicNote: 'Mengusulkan waktu bertemu dengan santai',
        culturalTip:
          'Balasan "Avec plaisir !" (dengan senang hati) terdengar hangat dan penuh antusiasme saat menerima ajakan.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Pesan singkat sore hari',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Luc',
            text: 'Ça te dit de prendre un café demain après-midi ?',
            translationId: 'Kamu mau minum kopi bareng besok siang?',
            highlightTerms: ['Ça te dit']
          },
          {
            speaker: 'Mira',
            text: 'Avec plaisir ! Vers quinze heures, ça te convient ?',
            translationId: 'Dengan senang hati! Sekitar jam tiga sore, cocok buatmu?',
            highlightTerms: ['Avec plaisir', 'ça te convient']
          },
          {
            speaker: 'Luc',
            text: 'Parfait, on se retrouve devant la librairie.',
            translationId: 'Pas sekali, kita ketemu di depan toko buku.',
            highlightTerms: ['on se retrouve']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-ca-te-dit',
            language: 'fr',
            term: 'Ça te dit',
            pronunciation: 'sa te di',
            contextClue: 'Cara akrab Luc mengajak Mira minum kopi.',
            meaningId: 'Kamu mau / tertarik untuk...',
            exampleSentence: 'Ça te dit d aller au cinéma ce soir ?',
            exampleTranslationId: 'Kamu mau pergi ke bioskop malam ini?',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l2'
          },
          {
            id: 'fr-v-avec-plaisir',
            language: 'fr',
            term: 'Avec plaisir',
            pronunciation: 'a-vek ple-zir',
            contextClue: 'Jawaban antusias Mira saat menerima ajakan.',
            meaningId: 'Dengan senang hati',
            exampleSentence: 'Tu viens dîner ? Oui, avec plaisir !',
            exampleTranslationId: 'Kamu mau ikut makan malam? Ya, dengan senang hati!',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l2'
          },
          {
            id: 'fr-v-on-se-retrouve',
            language: 'fr',
            term: 'on se retrouve',
            pronunciation: 'ong se re-truv',
            contextClue: 'Digunakan Luc untuk menentukan titik ketemu di depan toko buku.',
            meaningId: 'kita bertemu di...',
            exampleSentence: 'On se retrouve à la gare à midi.',
            exampleTranslationId: 'Kita bertemu di stasiun siang jam dua belas.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l2'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l2-c1',
            kind: 'mcq',
            promptId: 'Kapan penutur asli memakai ungkapan "Ça te dit de..."?',
            contextSnippet: 'Luc: Ça te dit de prendre un café demain ?',
            targetVocabId: 'fr-v-ca-te-dit',
            options: [
              'Saat mengajak teman melakukan sesuatu dengan santai',
              'Saat menanyakan arti sebuah kata',
              'Saat meminta maaf karena terlambat',
              'Saat memesan makanan di kasir'
            ],
            acceptedAnswers: ['Saat mengajak teman melakukan sesuatu dengan santai'],
            naturalAnswer: 'Saat mengajak teman melakukan sesuatu dengan santai',
            conciseExplanationId: '"Ça te dit de..." adalah cara paling alami di Prancis untuk mengajak teman (setara dengan "Are you up for...").'
          },
          {
            id: 'fr-u2-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Kita bertemu di depan toko buku."',
            targetVocabId: 'fr-v-on-se-retrouve',
            wordBank: ['On', 'se', 'retrouve', 'devant', 'la', 'librairie.', 'sommes'],
            acceptedAnswers: ['On se retrouve devant la librairie.', 'On se retrouve devant la librairie'],
            naturalAnswer: 'On se retrouve devant la librairie.',
            conciseExplanationId: 'Dalam percakapan sehari-hari, penutur Prancis lebih sering memakai "on" dibandingkan "nous" untuk arti "kita".'
          },
          {
            id: 'fr-u2-l2-c3',
            kind: 'type',
            promptId: 'Ketik jawaban ramah "Dengan senang hati" dalam bahasa Prancis (2 kata).',
            contextSnippet: 'Tu veux un café ? ____ !',
            targetVocabId: 'fr-v-avec-plaisir',
            acceptedAnswers: ['Avec plaisir', 'avec plaisir'],
            naturalAnswer: 'Avec plaisir',
            conciseExplanationId: '"Avec plaisir" bisa dipakai baik saat menerima ajakan maupun saat membalas ucapan terima kasih.'
          }
        ]
      },
      {
        id: 'fr-u2-l3',
        unitId: 'fr-u2',
        language: 'fr',
        order: 3,
        title: 'Lama Tinggal & Pengalaman',
        topicNote: 'Menyatakan durasi dengan "depuis"',
        culturalTip:
          'Untuk sesuatu yang mulai di masa lalu dan masih berlangsung sekarang, bahasa Prancis memakai bentuk sekarang + "depuis".',
        estimatedMinutes: 4,
        xpReward: 60,
        passageTitle: 'Berbincang di kelas memasak',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Claire',
            text: 'Tu habites à Paris depuis longtemps ?',
            translationId: 'Kamu sudah tinggal di Paris sejak lama?',
            highlightTerms: ['depuis longtemps']
          },
          {
            speaker: 'Fajar',
            text: 'Non, depuis deux semaines seulement, mais j adore ce quartier.',
            translationId: 'Belum, baru dua minggu saja, tapi saya sangat menyukai lingkungan ini.',
            highlightTerms: ['seulement', 'j adore']
          }
        ],
        newVocab: [
          {
            id: 'fr-v-depuis-longtemps',
            language: 'fr',
            term: 'depuis longtemps',
            pronunciation: 'de-pwi long-tang',
            contextClue: 'Ditanyakan Claire tentang lama tinggal Fajar di Paris.',
            meaningId: 'sejak lama',
            exampleSentence: 'Tu apprends le français depuis longtemps ?',
            exampleTranslationId: 'Apakah kamu sudah belajar bahasa Prancis sejak lama?',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l3'
          },
          {
            id: 'fr-v-seulement',
            language: 'fr',
            term: 'seulement',
            pronunciation: 'sel-mang',
            contextClue: 'Menekankan bahwa dua minggu masih tergolong sebentar.',
            meaningId: 'hanya / saja',
            exampleSentence: 'Je reste trois jours seulement.',
            exampleTranslationId: 'Saya tinggal tiga hari saja.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l3'
          },
          {
            id: 'fr-v-j-adore',
            language: 'fr',
            term: 'j adore',
            pronunciation: 'zha-dor',
            contextClue: 'Menyatakan rasa sangat suka terhadap lingkungan tempat tinggal.',
            meaningId: 'saya sangat suka',
            exampleSentence: 'J adore la cuisine française.',
            exampleTranslationId: 'Saya sangat menyukai masakan Prancis.',
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l3'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l3-c1',
            kind: 'mcq',
            promptId: 'Apa maksud pertanyaan "Tu habites à Paris depuis longtemps ?"',
            contextSnippet: 'Claire: Tu habites à Paris depuis longtemps ?',
            targetVocabId: 'fr-v-depuis-longtemps',
            options: [
              'Apakah kamu sudah lama tinggal di Paris?',
              'Apakah kamu sering pergi ke Paris?',
              'Apakah rumahmu jauh dari Paris?',
              'Kapan kamu akan berangkat ke Paris?'
            ],
            acceptedAnswers: ['Apakah kamu sudah lama tinggal di Paris?'],
            naturalAnswer: 'Apakah kamu sudah lama tinggal di Paris?',
            conciseExplanationId: '"Depuis" menyatakan durasi yang masih berlangsung sampai sekarang, dan "longtemps" berarti waktu yang lama.'
          },
          {
            id: 'fr-u2-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya sangat menyukai lingkungan ini."',
            targetVocabId: 'fr-v-j-adore',
            wordBank: ['J', 'adore', 'ce', 'quartier.', 'habite', 'depuis'],
            acceptedAnswers: ['J adore ce quartier.', 'J adore ce quartier'],
            naturalAnswer: 'J adore ce quartier.',
            conciseExplanationId: '"J adore" terasa lebih ekspresif daripada "J aime" saat memuji makanan atau tempat.'
          },
          {
            id: 'fr-u2-l3-c3',
            kind: 'type',
            promptId: 'Ketik frasa Prancis untuk "sejak lama" (2 kata).',
            contextSnippet: 'Tu apprends le français _____ ?',
            targetVocabId: 'fr-v-depuis-longtemps',
            acceptedAnswers: ['depuis longtemps'],
            naturalAnswer: 'depuis longtemps',
            conciseExplanationId: 'Huruf "s" dan "p" pada "longtemps" tidak dilafalkan, dibaca "long-tang".'
          }
        ]
      }
    ]
  }
];
