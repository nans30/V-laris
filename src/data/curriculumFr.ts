import type { Unit } from '../types/curriculum';

export const frenchUnits: Unit[] = [
  {
    id: 'fr-u1',
    language: 'fr',
    level: 'A1',
    order: 1,
    title: 'Unit 1: Sapaan Sopan & Toko Roti Paris',
    description: 'Menguasai sopan santun khas Prancis ("Bonjour" dulu sebelum memesan) serta pola dasar sehari-hari.',
    lessons: [
      {
        id: 'fr-u1-l1',
        unitId: 'fr-u1',
        language: 'fr',
        order: 1,
        title: 'Pagi di Boulangerie',
        topicNote: 'Memesan roti dan kopi dengan "Je voudrais"',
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
        title: 'Memperkenalkan Diri dengan Santai',
        topicNote: 'Menyebut nama, asal, dan kesukaan singkat',
        estimatedMinutes: 3,
        xpReward: 45,
        passageTitle: 'Bertemu teman baru di kelas memasak',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Claire',
            text: 'Salut ! Moi, c est Claire. Et toi, comment tu t appelles ?',
            translationId: 'Hai! Saya Claire. Kalau kamu, siapa namamu?',
            highlightTerms: ['Moi, c est']
          },
          {
            speaker: 'Fajar',
            text: 'Enchanté Claire ! Je m appelle Fajar, je viens d Indonésie.',
            translationId: 'Senang berkenalan Claire! Nama saya Fajar, saya berasal dari Indonesia.',
            highlightTerms: ['Enchanté', 'je viens de']
          },
          {
            speaker: 'Claire',
            text: 'Tu habites à Paris depuis longtemps ?',
            translationId: 'Kamu sudah tinggal di Paris sejak lama?',
            highlightTerms: ['depuis longtemps']
          },
          {
            speaker: 'Fajar',
            text: 'Non, depuis deux semaines seulement.',
            translationId: 'Belum, baru dua minggu saja.',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'fr-v-enchante',
            language: 'fr',
            term: 'Enchanté',
            pronunciation: 'ang-shang-te',
            contextClue: 'Respon ramah Fajar begitu Claire menyebutkan namanya.',
            meaningId: 'Senang berkenalan',
            exampleSentence: 'Bonjour Marc, enchanté !',
            exampleTranslationId: 'Halo Marc, senang berkenalan!',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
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
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
          },
          {
            id: 'fr-v-depuis-longtemps',
            language: 'fr',
            term: 'depuis longtemps',
            pronunciation: 'de-pwi long-tang',
            contextClue: 'Ditanyakan Claire tentang lama tinggal Fajar di Paris.',
            meaningId: 'sejak lama',
            exampleSentence: 'Tu apprends le français depuis longtemps ?',
            exampleTranslationId: 'Apakah kamu sudah belajar bahasa Prancis sejak lama?',
            unitId: 'fr-u1',
            lessonId: 'fr-u1-l2'
          }
        ],
        challenges: [
          {
            id: 'fr-u1-l2-c1',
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
            id: 'fr-u1-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya berasal dari Jakarta."',
            targetVocabId: 'fr-v-je-viens',
            wordBank: ['Je', 'viens', 'de', 'Jakarta.', 'habite', 'à'],
            acceptedAnswers: ['Je viens de Jakarta.', 'Je viens de Jakarta'],
            naturalAnswer: 'Je viens de Jakarta.',
            conciseExplanationId: 'Gunakan "de" setelah "je viens" untuk menyebut asal kota (menjadi "d\'" jika huruf berikutnya vokal).'
          },
          {
            id: 'fr-u1-l2-c3',
            kind: 'type',
            promptId: 'Ketik satu kata Prancis untuk menyapa "Senang berkenalan!"',
            contextSnippet: '_____ Claire ! Je m appelle Fajar.',
            targetVocabId: 'fr-v-enchante',
            acceptedAnswers: ['Enchanté', 'enchanté', 'Enchantée', 'enchantée'],
            naturalAnswer: 'Enchanté',
            conciseExplanationId: 'Penutur perempuan biasanya menulis "Enchantée" dengan tambahan huruf e, tetapi pelafalannya sama persis.'
          }
        ]
      },
      {
        id: 'fr-u1-l3',
        unitId: 'fr-u1',
        language: 'fr',
        order: 3,
        title: 'Menanyakan Harga & Membayar',
        topicNote: 'Bertransaksi di toko buku lokal',
        estimatedMinutes: 3,
        xpReward: 50,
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
            lessonId: 'fr-u1-l3'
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
            lessonId: 'fr-u1-l3'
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
            lessonId: 'fr-u1-l3'
          }
        ],
        challenges: [
          {
            id: 'fr-u1-l3-c1',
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
            id: 'fr-u1-l3-c2',
            kind: 'build',
            promptId: 'Susun pertanyaan: "Berapa harga buku ini?"',
            targetVocabId: 'fr-v-combien-coute',
            wordBank: ['Combien', 'coûte', 'ce', 'livre ?', 'euros', 'est'],
            acceptedAnswers: ['Combien coûte ce livre ?', 'Combien coûte ce livre?'],
            naturalAnswer: 'Combien coûte ce livre ?',
            conciseExplanationId: 'Pola "Combien coûte + benda tunggal?" adalah cara paling jelas menanyakan harga di toko.'
          },
          {
            id: 'fr-u1-l3-c3',
            kind: 'type',
            promptId: 'Ketik frasa Prancis untuk "berapa harga" (2 kata).',
            contextSnippet: 'Excusez-moi, _____ ce café ?',
            targetVocabId: 'fr-v-combien-coute',
            acceptedAnswers: ['combien coûte', 'Combien coûte'],
            naturalAnswer: 'combien coûte',
            conciseExplanationId: 'Jangan lupa huruf û pada "coûte" (bisa diklik dari tombol bantu di bawah input).'
          }
        ]
      }
    ]
  },
  {
    id: 'fr-u2',
    language: 'fr',
    level: 'A2',
    order: 2,
    title: 'Unit 2: Arah Jalan & Rutinitas',
    description: 'Menanyakan letak stasiun metro, memahami petunjuk arah, dan menceritakan kebiasaan harian.',
    lessons: [
      {
        id: 'fr-u2-l1',
        unitId: 'fr-u2',
        language: 'fr',
        order: 1,
        title: 'Mencari Stasiun Metro',
        topicNote: 'Memahami arah lurus, kiri, dan kanan',
        estimatedMinutes: 4,
        xpReward: 55,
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
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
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
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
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
            unitId: 'fr-u2',
            lessonId: 'fr-u2-l1'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l1-c1',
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
            id: 'fr-u2-l1-c2',
            kind: 'build',
            promptId: 'Susun petunjuk: "Jalan lurus terus, lalu belok kanan."',
            targetVocabId: 'fr-v-tout-droit',
            wordBank: ['Continuez', 'tout', 'droit,', 'puis', 'tournez', 'à', 'droite.', 'gauche'],
            acceptedAnswers: ['Continuez tout droit, puis tournez à droite.', 'Continuez tout droit puis tournez à droite'],
            naturalAnswer: 'Continuez tout droit, puis tournez à droite.',
            conciseExplanationId: 'Hati-hati membedakan "tout droit" (lurus terus, tanpa huruf e) dengan "à droite" (ke kanan, pakai e).'
          },
          {
            id: 'fr-u2-l1-c3',
            kind: 'type',
            promptId: 'Ketik frasa bahasa Prancis untuk "lurus terus" (2 kata).',
            contextSnippet: 'Continuez _____ pendant cinq minutes.',
            targetVocabId: 'fr-v-tout-droit',
            acceptedAnswers: ['tout droit'],
            naturalAnswer: 'tout droit',
            conciseExplanationId: 'Meski mirip kata "droite" (kanan), "tout droit" selalu berarti lurus terus ke depan.'
          }
        ]
      },
      {
        id: 'fr-u2-l2',
        unitId: 'fr-u2',
        language: 'fr',
        order: 2,
        title: 'Rutinitas Pagi di Rumah',
        topicNote: 'Menceritakan kebiasaan singkat dengan "d habitude"',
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
            lessonId: 'fr-u2-l2'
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
            lessonId: 'fr-u2-l2'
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
            lessonId: 'fr-u2-l2'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l2-c1',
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
            id: 'fr-u2-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Biasanya saya minum teh sebelum bekerja."',
            targetVocabId: 'fr-v-d-habitude',
            wordBank: ['D habitude,', 'je', 'bois', 'du', 'thé', 'avant', 'de', 'travailler.'],
            acceptedAnswers: ['D habitude, je bois du thé avant de travailler.', 'D habitude je bois du thé avant de travailler'],
            naturalAnswer: 'D habitude, je bois du thé avant de travailler.',
            conciseExplanationId: 'Meletakkan "D habitude" di awal kalimat membuat cerita rutinitas terdengar mengalir seperti penutur asli.'
          },
          {
            id: 'fr-u2-l2-c3',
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
        id: 'fr-u2-l3',
        unitId: 'fr-u2',
        language: 'fr',
        order: 3,
        title: 'Membuat Janji di Kafe',
        topicNote: 'Mengusulkan waktu bertemu dengan santai',
        estimatedMinutes: 4,
        xpReward: 60,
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
            lessonId: 'fr-u2-l3'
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
            lessonId: 'fr-u2-l3'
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
            lessonId: 'fr-u2-l3'
          }
        ],
        challenges: [
          {
            id: 'fr-u2-l3-c1',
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
            id: 'fr-u2-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Kita bertemu di depan toko buku."',
            targetVocabId: 'fr-v-on-se-retrouve',
            wordBank: ['On', 'se', 'retrouve', 'devant', 'la', 'librairie.', 'sommes'],
            acceptedAnswers: ['On se retrouve devant la librairie.', 'On se retrouve devant la librairie'],
            naturalAnswer: 'On se retrouve devant la librairie.',
            conciseExplanationId: 'Dalam percakapan sehari-hari, penutur Prancis lebih sering memakai "on" dibandingkan "nous" untuk arti "kita".'
          },
          {
            id: 'fr-u2-l3-c3',
            kind: 'type',
            promptId: 'Ketik jawaban ramah "Dengan senang hati" dalam bahasa Prancis (2 kata).',
            contextSnippet: 'Tu veux un café ? ____ !',
            targetVocabId: 'fr-v-avec-plaisir',
            acceptedAnswers: ['Avec plaisir', 'avec plaisir'],
            naturalAnswer: 'Avec plaisir',
            conciseExplanationId: '"Avec plaisir" bisa dipakai baik saat menerima ajakan maupun saat membalas ucapan terima kasih.'
          }
        ]
      }
    ]
  }
];
