import type { Unit } from '../types/curriculum';

export const germanUnits: Unit[] = [
  {
    id: 'de-u1',
    language: 'de',
    level: 'A1',
    order: 1,
    title: 'Unit 1: Sapaan & Kafe di Berlin',
    description: 'Mengenal pola sopan bahasa Jerman saat menyapa, memesan roti atau kopi, dan meminta tagihan.',
    lessons: [
      {
        id: 'de-u1-l1',
        unitId: 'de-u1',
        language: 'de',
        order: 1,
        title: 'Memesan di Toko Roti',
        topicNote: 'Menggunakan "Ich hätte gern" secara alami',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Pagi di Bäckerei',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Verkäuferin',
            text: 'Guten Morgen! Was darf es sein?',
            translationId: 'Selamat pagi! Mau pesan apa?',
            highlightTerms: ['Was darf es sein']
          },
          {
            speaker: 'Bima',
            text: 'Guten Morgen! Ich hätte gern einen Kaffee und eine Brezel.',
            translationId: 'Selamat pagi! Saya mau pesan satu kopi dan satu pretzel.',
            highlightTerms: ['Ich hätte gern']
          },
          {
            speaker: 'Verkäuferin',
            text: 'Sonst noch etwas?',
            translationId: 'Ada tambahan lain?',
            highlightTerms: ['Sonst noch etwas']
          },
          {
            speaker: 'Bima',
            text: 'Nein, das ist alles. Danke!',
            translationId: 'Tidak, itu saja. Terima kasih!',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'de-v-haette-gern',
            language: 'de',
            term: 'Ich hätte gern',
            pronunciation: 'ikh he-te gern',
            contextClue: 'Cara sopan yang dipakai Bima saat menyebutkan kopi dan pretzel.',
            meaningId: 'Saya mau pesan / saya ingin',
            exampleSentence: 'Ich hätte gern ein Glas Wasser.',
            exampleTranslationId: 'Saya mau pesan segelas air.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l1'
          },
          {
            id: 'de-v-was-darf',
            language: 'de',
            term: 'Was darf es sein',
            pronunciation: 'vas darf es zain',
            contextClue: 'Pertanyaan khas penjaga toko roti saat giliranmu memesan.',
            meaningId: 'Mau pesan apa?',
            exampleSentence: 'Hallo, was darf es sein?',
            exampleTranslationId: 'Halo, mau pesan apa?',
            unitId: 'de-u1',
            lessonId: 'de-u1-l1'
          },
          {
            id: 'de-v-sonst-noch',
            language: 'de',
            term: 'Sonst noch etwas',
            pronunciation: 'zonst nokh et-vas',
            contextClue: 'Ditanyakan penjual tepat sebelum kamu membayar pesanan.',
            meaningId: 'Ada tambahan lain?',
            exampleSentence: 'Ein Brot, bitte. Sonst noch etwas?',
            exampleTranslationId: 'Satu roti, ya. Ada tambahan lain?',
            unitId: 'de-u1',
            lessonId: 'de-u1-l1'
          }
        ],
        challenges: [
          {
            id: 'de-u1-l1-c1',
            kind: 'mcq',
            promptId: 'Saat penjaga toko bertanya "Sonst noch etwas?", apa maksudnya?',
            contextSnippet: 'Verkäuferin: Sonst noch etwas?',
            targetVocabId: 'de-v-sonst-noch',
            options: [
              'Apakah ada pesanan tambahan lain?',
              'Apakah Anda mau membayar dengan kartu?',
              'Apakah rotinya mau dipanaskan?',
              'Apakah Anda dari luar kota?'
            ],
            acceptedAnswers: ['Apakah ada pesanan tambahan lain?'],
            naturalAnswer: 'Apakah ada pesanan tambahan lain?',
            conciseExplanationId: '"Sonst noch etwas?" secara harfiah berarti "Selain itu masih ada sesuatu?", cara standar menanyakan tambahan pesanan.'
          },
          {
            id: 'de-u1-l1-c2',
            kind: 'build',
            promptId: 'Susun kalimat sopan: "Saya mau pesan satu kopi."',
            targetVocabId: 'de-v-haette-gern',
            wordBank: ['Ich', 'hätte', 'gern', 'einen', 'Kaffee.', 'will'],
            acceptedAnswers: ['Ich hätte gern einen Kaffee.', 'Ich hätte gern einen Kaffee'],
            naturalAnswer: 'Ich hätte gern einen Kaffee.',
            conciseExplanationId: 'Hindari "Ich will..." saat memesan makanan karena terdengar menuntut; penutur asli memakai "Ich hätte gern...".'
          },
          {
            id: 'de-u1-l1-c3',
            kind: 'type',
            promptId: 'Ketik frasa sopan "Saya mau pesan" dalam bahasa Jerman (3 kata).',
            contextSnippet: '_____ eine Brezel, bitte.',
            targetVocabId: 'de-v-haette-gern',
            acceptedAnswers: ['Ich hätte gern', 'ich hätte gern'],
            naturalAnswer: 'Ich hätte gern',
            conciseExplanationId: 'Gunakan tombol huruf ä di bawah kolom ketik untuk menulis "hätte" dengan tepat.'
          }
        ]
      },
      {
        id: 'de-u1-l2',
        unitId: 'de-u1',
        language: 'de',
        order: 2,
        title: 'Meminta Tagihan di Restoran',
        topicNote: 'Menyebut bayar terpisah atau digabung',
        estimatedMinutes: 3,
        xpReward: 45,
        passageTitle: 'Selesai makan siang bersama teman',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Lukas',
            text: 'Entschuldigung, wir möchten gern zahlen.',
            translationId: 'Permisi, kami ingin membayar.',
            highlightTerms: ['wir möchten gern zahlen']
          },
          {
            speaker: 'Kellner',
            text: 'Gern. Zusammen oder getrennt?',
            translationId: 'Baik. Digabung atau terpisah?',
            highlightTerms: ['Zusammen oder getrennt']
          },
          {
            speaker: 'Lukas',
            text: 'Getrennt, bitte. Kann ich mit Karte zahlen?',
            translationId: 'Terpisah, ya. Bisakah saya bayar dengan kartu?',
            highlightTerms: ['mit Karte']
          }
        ],
        newVocab: [
          {
            id: 'de-v-zahlen',
            language: 'de',
            term: 'zahlen',
            pronunciation: 'tsa-len',
            contextClue: 'Kata kerja saat kamu siap menyelesaikan tagihan makan.',
            meaningId: 'membayar',
            exampleSentence: 'Ich möchte bitte zahlen.',
            exampleTranslationId: 'Saya ingin membayar, tolong.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l2'
          },
          {
            id: 'de-v-getrennt',
            language: 'de',
            term: 'getrennt',
            pronunciation: 'ge-trent',
            contextClue: 'Pilihan lawan dari "zusammen" (digabung) saat bayar berteman.',
            meaningId: 'terpisah (bayar masing-masing)',
            exampleSentence: 'Wir zahlen heute getrennt.',
            exampleTranslationId: 'Hari ini kami bayar masing-masing.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l2'
          },
          {
            id: 'de-v-mit-karte',
            language: 'de',
            term: 'mit Karte',
            pronunciation: 'mit kar-te',
            contextClue: 'Cara pembayaran non-tunai yang ditanyakan Lukas.',
            meaningId: 'dengan kartu',
            exampleSentence: 'Kann man hier mit Karte zahlen?',
            exampleTranslationId: 'Bisakah di sini membayar dengan kartu?',
            unitId: 'de-u1',
            lessonId: 'de-u1-l2'
          }
        ],
        challenges: [
          {
            id: 'de-u1-l2-c1',
            kind: 'mcq',
            promptId: 'Di restoran Jerman, pelayan hampir selalu bertanya "Zusammen oder getrennt?". Artinya?',
            contextSnippet: 'Kellner: Gern. Zusammen oder getrennt?',
            targetVocabId: 'de-v-getrennt',
            options: [
              'Tagihannya digabung atau bayar terpisah?',
              'Mau makanan pembuka atau penutup?',
              'Duduk di dalam atau di luar?',
              'Air biasa atau air soda?'
            ],
            acceptedAnswers: ['Tagihannya digabung atau bayar terpisah?'],
            naturalAnswer: 'Tagihannya digabung atau bayar terpisah?',
            conciseExplanationId: '"Zusammen" berarti bersama/digabung, sementara "getrennt" berarti dipisah per orang.'
          },
          {
            id: 'de-u1-l2-c2',
            kind: 'build',
            promptId: 'Susun pertanyaan: "Bisakah saya bayar dengan kartu?"',
            targetVocabId: 'de-v-mit-karte',
            wordBank: ['Kann', 'ich', 'mit', 'Karte', 'zahlen?', 'bar'],
            acceptedAnswers: ['Kann ich mit Karte zahlen?', 'Kann ich mit Karte zahlen'],
            naturalAnswer: 'Kann ich mit Karte zahlen?',
            conciseExplanationId: 'Dalam kalimat tanya dengan "Kann", kata kerja utama ("zahlen") selalu ditempatkan di posisi paling akhir.'
          },
          {
            id: 'de-u1-l2-c3',
            kind: 'type',
            promptId: 'Ketik satu kata bahasa Jerman untuk "terpisah" saat membagi tagihan.',
            contextSnippet: '_____, bitte.',
            targetVocabId: 'de-v-getrennt',
            acceptedAnswers: ['getrennt', 'Getrennt'],
            naturalAnswer: 'Getrennt',
            conciseExplanationId: 'Cukup sebut "Getrennt, bitte" agar pelayan menghitung pesananmu sendiri.'
          }
        ]
      },
      {
        id: 'de-u1-l3',
        unitId: 'de-u1',
        language: 'de',
        order: 3,
        title: 'Memperkenalkan Diri',
        topicNote: 'Menyebut asal negara dan bahasa yang dipelajari',
        estimatedMinutes: 3,
        xpReward: 50,
        passageTitle: 'Catatan perkenalan kelas bahasa',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Catatan',
            text: 'Hallo, ich heiße Sari und komme aus Indonesien.',
            translationId: 'Halo, nama saya Sari dan saya berasal dari Indonesia.',
            highlightTerms: ['ich heiße', 'komme aus']
          },
          {
            speaker: 'Catatan',
            text: 'Ich wohne seit einem Monat in München und lerne jeden Tag Deutsch.',
            translationId: 'Saya tinggal sejak sebulan lalu di Munich dan belajar bahasa Jerman setiap hari.',
            highlightTerms: ['jeden Tag']
          }
        ],
        newVocab: [
          {
            id: 'de-v-heisse',
            language: 'de',
            term: 'ich heiße',
            pronunciation: 'ikh hai-se',
            contextClue: 'Cara paling umum memperkenalkan nama sendiri.',
            meaningId: 'nama saya / saya dipanggil',
            exampleSentence: 'Hallo, ich heiße Jonas.',
            exampleTranslationId: 'Halo, nama saya Jonas.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l3'
          },
          {
            id: 'de-v-komme-aus',
            language: 'de',
            term: 'komme aus',
            pronunciation: 'ko-me aus',
            contextClue: 'Menyebut asal negara atau kota kelahiran.',
            meaningId: 'berasal dari',
            exampleSentence: 'Ich komme aus Surabaya.',
            exampleTranslationId: 'Saya berasal dari Surabaya.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l3'
          },
          {
            id: 'de-v-jeden-tag',
            language: 'de',
            term: 'jeden Tag',
            pronunciation: 'ye-den tak',
            contextClue: 'Menjelaskan seberapa sering Sari berlatih bahasa Jerman.',
            meaningId: 'setiap hari',
            exampleSentence: 'Ich trinke jeden Tag Kaffee.',
            exampleTranslationId: 'Saya minum kopi setiap hari.',
            unitId: 'de-u1',
            lessonId: 'de-u1-l3'
          }
        ],
        challenges: [
          {
            id: 'de-u1-l3-c1',
            kind: 'mcq',
            promptId: 'Apa arti kalimat "Ich lerne jeden Tag Deutsch"?',
            contextSnippet: 'Ich wohne seit einem Monat in München und lerne jeden Tag Deutsch.',
            targetVocabId: 'de-v-jeden-tag',
            options: [
              'Saya belajar bahasa Jerman setiap hari',
              'Saya mengajar bahasa Jerman minggu ini',
              'Saya bekerja di Jerman setiap bulan',
              'Saya tinggal di Jerman tahun lalu'
            ],
            acceptedAnswers: ['Saya belajar bahasa Jerman setiap hari'],
            naturalAnswer: 'Saya belajar bahasa Jerman setiap hari',
            conciseExplanationId: '"Jeden Tag" berarti setiap hari; perhatikan kata benda "Tag" selalu diawali huruf kapital dalam bahasa Jerman.'
          },
          {
            id: 'de-u1-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya berasal dari Indonesia."',
            targetVocabId: 'de-v-komme-aus',
            wordBank: ['Ich', 'komme', 'aus', 'Indonesien.', 'wohne', 'in'],
            acceptedAnswers: ['Ich komme aus Indonesien.', 'Ich komme aus Indonesien'],
            naturalAnswer: 'Ich komme aus Indonesien.',
            conciseExplanationId: 'Gunakan "komme aus" untuk tempat asal, sedangkan "wohne in" untuk tempat tinggal sekarang.'
          },
          {
            id: 'de-u1-l3-c3',
            kind: 'type',
            promptId: 'Lengkapi perkenalan: "Nama saya Adi." (ketik 2 kata bahasa Jerman).',
            contextSnippet: 'Hallo, _____ Adi.',
            targetVocabId: 'de-v-heisse',
            acceptedAnswers: ['ich heiße', 'Ich heiße', 'ich heisse', 'Ich heisse'],
            naturalAnswer: 'ich heiße',
            conciseExplanationId: 'Huruf "ß" dibaca seperti "ss" tajam. Kamu juga bisa mengetiknya dengan tombol bantu ß.'
          }
        ]
      }
    ]
  },
  {
    id: 'de-u2',
    language: 'de',
    level: 'A2',
    order: 2,
    title: 'Unit 2: Kereta & Arah di Kota',
    description: 'Membaca pengumuman stasiun, menanyakan peron, dan mengatur janji bertemu tepat waktu.',
    lessons: [
      {
        id: 'de-u2-l1',
        unitId: 'de-u2',
        language: 'de',
        order: 1,
        title: 'Mengejar Kereta di Stasiun',
        topicNote: 'Menanyakan peron dan perpindahan kereta',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Di stasiun utama Hamburg',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Rudi',
            text: 'Entschuldigung, von welchem Gleis fährt der Zug nach Berlin ab?',
            translationId: 'Permisi, dari peron berapa kereta ke Berlin berangkat?',
            highlightTerms: ['von welchem Gleis', 'fährt ... ab']
          },
          {
            speaker: 'Petugas',
            text: 'Von Gleis 7. Aber er hat heute zehn Minuten Verspätung.',
            translationId: 'Dari peron 7. Tapi hari ini keretanya terlambat sepuluh menit.',
            highlightTerms: ['Verspätung']
          },
          {
            speaker: 'Rudi',
            text: 'Muss ich unterwegs umsteigen?',
            translationId: 'Apakah saya harus pindah kereta di tengah jalan?',
            highlightTerms: ['umsteigen']
          },
          {
            speaker: 'Petugas',
            text: 'Nein, das ist eine Direktverbindung.',
            translationId: 'Tidak, ini rute langsung.',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'de-v-gleis',
            language: 'de',
            term: 'Gleis',
            pronunciation: 'glais',
            contextClue: 'Tempat kereta berhenti yang bernomor 7 di stasiun.',
            meaningId: 'peron / jalur kereta',
            exampleSentence: 'Der Zug kommt auf Gleis 4 an.',
            exampleTranslationId: 'Kereta tiba di peron 4.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l1'
          },
          {
            id: 'de-v-verspaetung',
            language: 'de',
            term: 'Verspätung',
            pronunciation: 'fer-shpe-tung',
            contextClue: 'Kabar bahwa kereta mundur sepuluh menit dari jadwal.',
            meaningId: 'keterlambatan',
            exampleSentence: 'Unser Bus hat fünf Minuten Verspätung.',
            exampleTranslationId: 'Bus kami terlambat lima menit.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l1'
          },
          {
            id: 'de-v-umsteigen',
            language: 'de',
            term: 'umsteigen',
            pronunciation: 'um-shtai-gen',
            contextClue: 'Ditanyakan Rudi untuk memastikan apakah rutenya langsung atau transit.',
            meaningId: 'pindah kendaraan / transit',
            exampleSentence: 'In Köln müssen wir umsteigen.',
            exampleTranslationId: 'Di Cologne kita harus pindah kereta.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l1'
          }
        ],
        challenges: [
          {
            id: 'de-u2-l1-c1',
            kind: 'mcq',
            promptId: 'Jika layar stasiun bertuliskan "10 Minuten Verspätung", apa artinya?',
            contextSnippet: 'Er hat heute zehn Minuten Verspätung.',
            targetVocabId: 'de-v-verspaetung',
            options: [
              'Kereta terlambat 10 menit',
              'Kereta berangkat 10 menit lebih awal',
              'Perjalanan hanya memakan waktu 10 menit',
              'Pintu kereta ditutup dalam 10 menit'
            ],
            acceptedAnswers: ['Kereta terlambat 10 menit'],
            naturalAnswer: 'Kereta terlambat 10 menit',
            conciseExplanationId: 'Ungkapan "Verspätung haben" (memiliki keterlambatan) adalah cara baku menyebut kereta atau bus yang telat.'
          },
          {
            id: 'de-u2-l1-c2',
            kind: 'build',
            promptId: 'Susun pertanyaan: "Apakah saya harus pindah kereta?"',
            targetVocabId: 'de-v-umsteigen',
            wordBank: ['Muss', 'ich', 'umsteigen?', 'fahren', 'kann'],
            acceptedAnswers: ['Muss ich umsteigen?', 'Muss ich umsteigen'],
            naturalAnswer: 'Muss ich umsteigen?',
            conciseExplanationId: 'Dengan kata kerja modal "Muss", kata kerja "umsteigen" tetap utuh di akhir kalimat.'
          },
          {
            id: 'de-u2-l1-c3',
            kind: 'type',
            promptId: 'Ketik kata benda bahasa Jerman untuk "peron" (1 kata, huruf pertama kapital).',
            contextSnippet: 'Der Zug fährt von _____ 7 ab.',
            targetVocabId: 'de-v-gleis',
            acceptedAnswers: ['Gleis', 'gleis'],
            naturalAnswer: 'Gleis',
            conciseExplanationId: 'Semua kata benda dalam bahasa Jerman, termasuk "Gleis", ditulis dengan huruf awal kapital.'
          }
        ]
      },
      {
        id: 'de-u2-l2',
        unitId: 'de-u2',
        language: 'de',
        order: 2,
        title: 'Membuat Janji Temu',
        topicNote: 'Menyepakati waktu dan tempat bertemu',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Obrolan merencanakan makan malam',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Anna',
            text: 'Hast du am Freitagabend Zeit?',
            translationId: 'Apakah kamu punya waktu Jumat malam?',
            highlightTerms: ['Hast du ... Zeit']
          },
          {
            speaker: 'Tino',
            text: 'Ja, ab 19 Uhr passt es mir gut.',
            translationId: 'Ya, mulai jam 7 malam cocok buat saya.',
            highlightTerms: ['passt es mir gut']
          },
          {
            speaker: 'Anna',
            text: 'Super! Wollen wir uns vor dem Kino treffen?',
            translationId: 'Bagus! Mau bertemu di depan bioskop?',
            highlightTerms: ['uns ... treffen']
          }
        ],
        newVocab: [
          {
            id: 'de-v-passt-mir',
            language: 'de',
            term: 'passt es mir gut',
            pronunciation: 'past es mir gut',
            contextClue: 'Cara Tino menyetujui jam 7 malam karena jadwalnya luang.',
            meaningId: 'cocok buat saya',
            exampleSentence: 'Montag um zehn passt es mir gut.',
            exampleTranslationId: 'Senin jam sepuluh cocok buat saya.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l2'
          },
          {
            id: 'de-v-zeit-haben',
            language: 'de',
            term: 'Zeit',
            pronunciation: 'tsait',
            contextClue: 'Hal yang ditanyakan Anna sebelum mengajak bertemu.',
            meaningId: 'waktu luang',
            exampleSentence: 'Ich habe morgen leider keine Zeit.',
            exampleTranslationId: 'Sayangnya besok saya tidak ada waktu.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l2'
          },
          {
            id: 'de-v-treffen',
            language: 'de',
            term: 'treffen',
            pronunciation: 'tre-fen',
            contextClue: 'Aktivitas yang diusulkan Anna di depan bioskop.',
            meaningId: 'bertemu',
            exampleSentence: 'Wir treffen uns am Bahnhof.',
            exampleTranslationId: 'Kita bertemu di stasiun.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l2'
          }
        ],
        challenges: [
          {
            id: 'de-u2-l2-c1',
            kind: 'mcq',
            promptId: 'Apa arti respons "Ab 19 Uhr passt es mir gut"?',
            contextSnippet: 'Tino: Ja, ab 19 Uhr passt es mir gut.',
            targetVocabId: 'de-v-passt-mir',
            options: [
              'Mulai jam 19.00 cocok buat saya',
              'Saya harus pulang sebelum jam 19.00',
              'Filmnya selesai jam 19.00',
              'Saya terlambat sampai jam 19.00'
            ],
            acceptedAnswers: ['Mulai jam 19.00 cocok buat saya'],
            naturalAnswer: 'Mulai jam 19.00 cocok buat saya',
            conciseExplanationId: '"Ab" berarti mulai dari, dan "passt mir gut" adalah ungkapan alami untuk menyetujui jadwal.'
          },
          {
            id: 'de-u2-l2-c2',
            kind: 'build',
            promptId: 'Susun pertanyaan: "Apakah kamu punya waktu besok?"',
            targetVocabId: 'de-v-zeit-haben',
            wordBank: ['Hast', 'du', 'morgen', 'Zeit?', 'bist', 'Uhr'],
            acceptedAnswers: ['Hast du morgen Zeit?', 'Hast du morgen Zeit'],
            naturalAnswer: 'Hast du morgen Zeit?',
            conciseExplanationId: 'Pertanyaan ya/tidak dalam bahasa Jerman langsung diawali kata kerja ("Hast") sebelum subjek ("du").'
          },
          {
            id: 'de-u2-l2-c3',
            kind: 'type',
            promptId: 'Lengkapi kalimat: "Kita bertemu di stasiun." (ketik 1 kata kerja bahasa Jerman).',
            contextSnippet: 'Wir _____ uns am Bahnhof.',
            targetVocabId: 'de-v-treffen',
            acceptedAnswers: ['treffen'],
            naturalAnswer: 'treffen',
            conciseExplanationId: 'Untuk subjek "wir" (kami/kita), kata kerja "treffen" memakai bentuk dasar "treffen".'
          }
        ]
      },
      {
        id: 'de-u2-l3',
        unitId: 'de-u2',
        language: 'de',
        order: 3,
        title: 'Belanja di Pasar Mingguan',
        topicNote: 'Menanyakan harga dan kesegaran barang',
        estimatedMinutes: 4,
        xpReward: 60,
        passageTitle: 'Catatan belanja Sabtu pagi',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Narasi',
            text: 'Am Samstag gehe ich gern auf den Wochenmarkt, weil das Obst dort sehr frisch ist.',
            translationId: 'Hari Sabtu saya suka pergi ke pasar mingguan karena buah di sana sangat segar.',
            highlightTerms: ['weil', 'sehr frisch']
          },
          {
            speaker: 'Pembeli',
            text: 'Was kosten die Erdbeeren? Ich nehme ein halbes Kilo.',
            translationId: 'Berapa harga stroberinya? Saya ambil setengah kilo.',
            highlightTerms: ['Was kosten', 'Ich nehme']
          }
        ],
        newVocab: [
          {
            id: 'de-v-was-kosten',
            language: 'de',
            term: 'Was kosten',
            pronunciation: 'vas kos-ten',
            contextClue: 'Dipakai untuk menanyakan harga barang berjumlah jamak seperti stroberi.',
            meaningId: 'Berapa harga (jamak)',
            exampleSentence: 'Was kosten die Äpfel heute?',
            exampleTranslationId: 'Berapa harga apel hari ini?',
            unitId: 'de-u2',
            lessonId: 'de-u2-l3'
          },
          {
            id: 'de-v-ich-nehme',
            language: 'de',
            term: 'Ich nehme',
            pronunciation: 'ikh ne-me',
            contextClue: 'Cara singkat memilih barang yang ingin dibeli.',
            meaningId: 'Saya ambil / saya beli ini',
            exampleSentence: 'Ich nehme zwei Tomaten, bitte.',
            exampleTranslationId: 'Saya ambil dua tomat, ya.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l3'
          },
          {
            id: 'de-v-weil',
            language: 'de',
            term: 'weil',
            pronunciation: 'vail',
            contextClue: 'Kata penghubung yang menjelaskan alasan suka ke pasar.',
            meaningId: 'karena',
            exampleSentence: 'Ich bleibe zu Hause, weil es regnet.',
            exampleTranslationId: 'Saya di rumah karena sedang hujan.',
            unitId: 'de-u2',
            lessonId: 'de-u2-l3'
          }
        ],
        challenges: [
          {
            id: 'de-u2-l3-c1',
            kind: 'mcq',
            promptId: 'Perhatikan urutan kata setelah "weil" pada "...weil das Obst dort sehr frisch ist." Apa ciri khasnya?',
            contextSnippet: '...weil das Obst dort sehr frisch ist.',
            targetVocabId: 'de-v-weil',
            options: [
              'Kata kerja ("ist") pindah ke paling akhir kalimat',
              'Subjek dihilangkan seluruhnya',
              'Kata sifat selalu berubah jadi huruf kapital',
              'Kalimat harus ditutup dengan tanda tanya'
            ],
            acceptedAnswers: ['Kata kerja ("ist") pindah ke paling akhir kalimat'],
            naturalAnswer: 'Kata kerja ("ist") pindah ke paling akhir kalimat',
            conciseExplanationId: 'Setelah kata sambung "weil" (karena), kata kerja utama selalu ditaruh di ujung anak kalimat.'
          },
          {
            id: 'de-u2-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat saat belanja: "Saya ambil setengah kilo."',
            targetVocabId: 'de-v-ich-nehme',
            wordBank: ['Ich', 'nehme', 'ein', 'halbes', 'Kilo.', 'kostet'],
            acceptedAnswers: ['Ich nehme ein halbes Kilo.', 'Ich nehme ein halbes Kilo'],
            naturalAnswer: 'Ich nehme ein halbes Kilo.',
            conciseExplanationId: '"Ich nehme..." adalah cara paling ringkas dan alami untuk menunjuk barang yang ingin dibeli.'
          },
          {
            id: 'de-u2-l3-c3',
            kind: 'type',
            promptId: 'Ketik kata penghubung bahasa Jerman yang berarti "karena" (1 kata).',
            contextSnippet: 'Ich gehe zum Markt, _____ das Obst frisch ist.',
            targetVocabId: 'de-v-weil',
            acceptedAnswers: ['weil'],
            naturalAnswer: 'weil',
            conciseExplanationId: 'Gunakan "weil" saat ingin memberi alasan di belakang klausa utama.'
          }
        ]
      }
    ]
  }
];
