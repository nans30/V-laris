import type { Unit } from '../types/curriculum';

export const spanishUnits: Unit[] = [
  {
    id: 'es-u0',
    language: 'es',
    level: 'A1.1',
    order: 1,
    title: 'Unit 1: ¡Hola!, Nama & Kata Sopan',
    description: 'Langkah pertama bahasa Spanyol: menyapa hangat, menyebut nama, terima kasih, dan menanyakan kabar.',
    guidebook: {
      grammarFocus:
        'Huruf "h" dalam bahasa Spanyol selalu bisu ("Hola" dibaca "o-la"). Tanda tanya terbalik (¿) dan seru terbalik (¡) selalu membuka kalimat tanya atau seru.',
      culturalNote:
        'Subjek "yo" (saya) hampir selalu boleh dihilangkan karena akhiran kata kerjanya sudah jelas, misalnya "Me llamo Ana" atau "Soy de Indonesia".',
      keyPhrases: [
        { phrase: '¡Hola! Me llamo...', meaningId: 'Halo! Nama saya...' },
        { phrase: 'Mucho gusto', meaningId: 'Senang berkenalan' },
        { phrase: 'Muchas gracias / De nada', meaningId: 'Terima kasih banyak / Sama-sama' },
        { phrase: '¿Qué tal? Muy bien', meaningId: 'Apa kabar? Sangat baik' }
      ]
    },
    lessons: [
      {
        id: 'es-u0-l1',
        unitId: 'es-u0',
        language: 'es',
        order: 1,
        title: '¡Hola! & Me llamo...',
        topicNote: 'Menyapa hangat dan menyebut namamu',
        culturalTip:
          'Dua huruf "ll" pada "Me llamo" diucapkan seperti "y" lembut ("me ya-mo").',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Sapaan pertama di kelas bahasa',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Lucía',
            text: '¡Hola! Me llamo Lucía.',
            translationId: 'Halo! Nama saya Lucía.',
            highlightTerms: ['Me llamo']
          },
          {
            speaker: 'Dito',
            text: '¡Buenos días! Soy Dito. Mucho gusto.',
            translationId: 'Selamat pagi! Saya Dito. Senang berkenalan.',
            highlightTerms: ['Buenos días', 'Mucho gusto']
          },
          {
            speaker: 'Lucía',
            text: '¡Igualmente, Dito!',
            translationId: 'Senang berkenalan juga, Dito!',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'es-v-me-llamo',
            language: 'es',
            term: 'Me llamo',
            pronunciation: 'me ya-mo',
            contextClue: 'Cara paling umum memperkenalkan nama sendiri.',
            meaningId: 'Nama saya',
            exampleSentence: 'Hola, me llamo Mateo.',
            exampleTranslationId: 'Halo, nama saya Mateo.',
            unitId: 'es-u0',
            lessonId: 'es-u0-l1'
          },
          {
            id: 'es-v-buenos-dias',
            language: 'es',
            term: 'Buenos días',
            pronunciation: 'bwe-nos di-as',
            contextClue: 'Sapaan pagi yang hangat diucapkan Dito.',
            meaningId: 'Selamat pagi',
            exampleSentence: '¡Buenos días a todos!',
            exampleTranslationId: 'Selamat pagi semuanya!',
            unitId: 'es-u0',
            lessonId: 'es-u0-l1'
          },
          {
            id: 'es-v-mucho-gusto',
            language: 'es',
            term: 'Mucho gusto',
            pronunciation: 'mu-cho gus-to',
            contextClue: 'Diucapkan saat pertama kali berkenalan dengan seseorang.',
            meaningId: 'Senang berkenalan',
            exampleSentence: 'Hola Sofía, mucho gusto.',
            exampleTranslationId: 'Halo Sofía, senang berkenalan.',
            unitId: 'es-u0',
            lessonId: 'es-u0-l1'
          }
        ],
        challenges: [
          {
            id: 'es-u0-l1-c1',
            kind: 'mcq',
            promptId: 'Apa arti ungkapan "Mucho gusto" saat berkenalan?',
            contextSnippet: 'Dito: ¡Buenos días! Soy Dito. Mucho gusto.',
            targetVocabId: 'es-v-mucho-gusto',
            options: [
              'Senang berkenalan',
              'Sampai jumpa nanti',
              'Satu tiket kereta',
              'Tagihannya, tolong'
            ],
            acceptedAnswers: ['Senang berkenalan'],
            naturalAnswer: 'Senang berkenalan',
            conciseExplanationId: '"Mucho gusto" secara harfiah berarti "sangat menyenangkan", ucapan standar setelah berkenalan.'
          },
          {
            id: 'es-u0-l1-c2',
            kind: 'build',
            promptId: 'Susun perkenalan: "Halo, nama saya Dito."',
            targetVocabId: 'es-v-me-llamo',
            wordBank: ['¡Hola,', 'me', 'llamo', 'Dito!', 'días', 'gusto'],
            acceptedAnswers: ['¡Hola, me llamo Dito!', 'Hola me llamo Dito'],
            naturalAnswer: '¡Hola, me llamo Dito!',
            conciseExplanationId: 'Kamu tidak perlu menulis "Yo" di depan "me llamo".'
          },
          {
            id: 'es-u0-l1-c3',
            kind: 'type',
            promptId: 'Ketik ucapan "Selamat pagi" dalam bahasa Spanyol (2 kata, pakai tombol í).',
            contextSnippet: '¡_____! Soy Dito.',
            targetVocabId: 'es-v-buenos-dias',
            acceptedAnswers: ['Buenos días', 'buenos días'],
            naturalAnswer: 'Buenos días',
            conciseExplanationId: 'Meski "día" berakhiran a, kata ini bergender maskulin sehingga pasangannya "Buenos días".'
          }
        ]
      },
      {
        id: 'es-u0-l2',
        unitId: 'es-u0',
        language: 'es',
        order: 2,
        title: 'Gracias, Por favor & Perdón',
        topicNote: 'Kata sopan wajib dalam obrolan sehari-hari',
        culturalTip:
          'Di Spanyol dan Amerika Latin, "Perdón" atau "Disculpa" sangat efektif untuk permisi dengan sopan sebelum bertanya.',
        estimatedMinutes: 3,
        xpReward: 35,
        passageTitle: 'Di pintu masuk stasiun',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Tari',
            text: 'Perdón, ¿dónde está la salida, por favor?',
            translationId: 'Permisi, di mana pintu keluar, tolong?',
            highlightTerms: ['Perdón', 'por favor']
          },
          {
            speaker: 'Petugas',
            text: 'Aquí a la derecha.',
            translationId: 'Di sini ke sebelah kanan.',
            highlightTerms: []
          },
          {
            speaker: 'Tari',
            text: '¡Muchas gracias!',
            translationId: 'Terima kasih banyak!',
            highlightTerms: ['Muchas gracias']
          },
          {
            speaker: 'Petugas',
            text: 'De nada.',
            translationId: 'Sama-sama.',
            highlightTerms: ['De nada']
          }
        ],
        newVocab: [
          {
            id: 'es-v-perdon',
            language: 'es',
            term: 'Perdón',
            pronunciation: 'per-don',
            contextClue: 'Diucapkan Tari sebelum menanyakan letak pintu keluar.',
            meaningId: 'Permisi / maaf',
            exampleSentence: 'Perdón, ¿puedo pasar?',
            exampleTranslationId: 'Permisi, boleh saya lewat?',
            unitId: 'es-u0',
            lessonId: 'es-u0-l2'
          },
          {
            id: 'es-v-muchas-gracias',
            language: 'es',
            term: 'Muchas gracias',
            pronunciation: 'mu-chas gra-syas',
            contextClue: 'Ucapan terima kasih hangat Tari kepada petugas.',
            meaningId: 'Terima kasih banyak',
            exampleSentence: 'Muchas gracias por tu ayuda.',
            exampleTranslationId: 'Terima kasih banyak atas bantuanmu.',
            unitId: 'es-u0',
            lessonId: 'es-u0-l2'
          },
          {
            id: 'es-v-de-nada',
            language: 'es',
            term: 'De nada',
            pronunciation: 'de na-da',
            contextClue: 'Jawaban singkat petugas setelah Tari berterima kasih.',
            meaningId: 'Sama-sama',
            exampleSentence: '¡Gracias! De nada, amigo.',
            exampleTranslationId: 'Terima kasih! Sama-sama, kawan.',
            unitId: 'es-u0',
            lessonId: 'es-u0-l2'
          }
        ],
        challenges: [
          {
            id: 'es-u0-l2-c1',
            kind: 'mcq',
            promptId: 'Jika seseorang berkata "Muchas gracias!", apa balasan yang paling alami?',
            contextSnippet: 'Tari: ¡Muchas gracias! / Petugas: De nada.',
            targetVocabId: 'es-v-de-nada',
            options: [
              'De nada (Sama-sama)',
              'La cuenta (Tagihan)',
              'Ida y vuelta (Pulang-pergi)',
              'Al principio (Pada awalnya)'
            ],
            acceptedAnswers: ['De nada (Sama-sama)'],
            naturalAnswer: 'De nada (Sama-sama)',
            conciseExplanationId: '"De nada" secara harfiah berarti "bukan apa-apa", setara dengan "sama-sama".'
          },
          {
            id: 'es-u0-l2-c2',
            kind: 'build',
            promptId: 'Susun ucapan: "Terima kasih banyak!"',
            targetVocabId: 'es-v-muchas-gracias',
            wordBank: ['¡Muchas', 'gracias!', 'De', 'nada'],
            acceptedAnswers: ['¡Muchas gracias!', 'Muchas gracias!'],
            naturalAnswer: '¡Muchas gracias!',
            conciseExplanationId: 'Karena "gracias" berbentuk jamak feminin, kata pasangannya adalah "muchas" (bukan "mucho").'
          },
          {
            id: 'es-u0-l2-c3',
            kind: 'type',
            promptId: 'Ketik balasan "Sama-sama" dalam bahasa Spanyol (2 kata).',
            contextSnippet: '¡Gracias! _____.',
            targetVocabId: 'es-v-de-nada',
            acceptedAnswers: ['De nada', 'de nada'],
            naturalAnswer: 'De nada',
            conciseExplanationId: '"De nada" mudah diingat dan selalu sopan di semua negara berbahasa Spanyol.'
          }
        ]
      },
      {
        id: 'es-u0-l3',
        unitId: 'es-u0',
        language: 'es',
        order: 3,
        title: '¿Qué tal? & Kabar Harian',
        topicNote: 'Menanyakan kabar dan berpamitan hangat',
        culturalTip:
          'Di Spanyol, "¿Qué tal?" lebih sering dipakai sehari-hari daripada "¿Cómo estás?" yang sedikit lebih formal.',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Berpapasan dengan tetangga',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Sofía',
            text: '¡Hola! ¿Qué tal todo por aquí?',
            translationId: 'Halo! Apa kabar semuanya di sini?',
            highlightTerms: ['¿Qué tal']
          },
          {
            speaker: 'Dimas',
            text: 'Muy bien, gracias. Un poco ocupado con el trabajo, ¿y tú?',
            translationId: 'Sangat baik, terima kasih. Agak sibuk dengan pekerjaan, kalau kamu?',
            highlightTerms: ['Un poco ocupado']
          },
          {
            speaker: 'Sofía',
            text: 'Todo tranquilo. ¡Nos vemos luego!',
            translationId: 'Semuanya tenang dan lancar. Sampai ketemu nanti!',
            highlightTerms: ['Nos vemos luego']
          }
        ],
        newVocab: [
          {
            id: 'es-v-que-tal',
            language: 'es',
            term: '¿Qué tal',
            pronunciation: 'ke tal',
            contextClue: 'Sapaan cepat Sofía untuk menanyakan kabar Dimas.',
            meaningId: 'Apa kabar / bagaimana?',
            exampleSentence: 'Hola Luis, ¿qué tal tu semana?',
            exampleTranslationId: 'Halo Luis, bagaimana minggumu?',
            unitId: 'es-u0',
            lessonId: 'es-u0-l3'
          },
          {
            id: 'es-v-un-poco',
            language: 'es',
            term: 'Un poco',
            pronunciation: 'un po-ko',
            contextClue: 'Dipakai Dimas untuk memperhalus kata "sibuk" agar tidak berlebihan.',
            meaningId: 'Sedikit / agak',
            exampleSentence: 'Hoy hace un poco de frío.',
            exampleTranslationId: 'Hari ini agak dingin.',
            unitId: 'es-u0',
            lessonId: 'es-u0-l3'
          },
          {
            id: 'es-v-nos-vemos',
            language: 'es',
            term: 'Nos vemos luego',
            pronunciation: 'nos be-mos lwe-go',
            contextClue: 'Ucapan perpisahan Sofía karena mereka akan berjumpa lagi.',
            meaningId: 'Sampai ketemu nanti',
            exampleSentence: 'Gracias por venir, ¡nos vemos luego!',
            exampleTranslationId: 'Terima kasih sudah datang, sampai ketemu nanti!',
            unitId: 'es-u0',
            lessonId: 'es-u0-l3'
          }
        ],
        challenges: [
          {
            id: 'es-u0-l3-c1',
            kind: 'mcq',
            promptId: 'Apa arti ungkapan "Nos vemos luego" di akhir obrolan?',
            contextSnippet: 'Sofía: Todo tranquilo. ¡Nos vemos luego!',
            targetVocabId: 'es-v-nos-vemos',
            options: [
              'Sampai bertemu nanti',
              'Selamat tidur',
              'Mohon tunggu sebentar',
              'Saya lupa alamatnya'
            ],
            acceptedAnswers: ['Sampai bertemu nanti'],
            naturalAnswer: 'Sampai bertemu nanti',
            conciseExplanationId: '"Nos vemos" secara harfiah berarti "kita saling melihat", cara paling hangat berpamitan dalam bahasa Spanyol.'
          },
          {
            id: 'es-u0-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Saya agak sibuk hari ini."',
            targetVocabId: 'es-v-un-poco',
            wordBank: ['Estoy', 'un', 'poco', 'ocupado', 'hoy.', 'muy'],
            acceptedAnswers: ['Estoy un poco ocupado hoy.', 'Estoy un poco ocupado hoy'],
            naturalAnswer: 'Estoy un poco ocupado hoy.',
            conciseExplanationId: 'Gunakan "Estoy" (bukan "Soy") untuk kondisi sementara seperti sibuk atau lelah.'
          },
          {
            id: 'es-u0-l3-c3',
            kind: 'type',
            promptId: 'Ketik sapaan singkat "Apa kabar" dalam bahasa Spanyol (2 kata).',
            contextSnippet: '¡Hola! ¿_____ todo?',
            targetVocabId: 'es-v-que-tal',
            acceptedAnswers: ['Qué tal', 'qué tal', 'Que tal', 'que tal'],
            naturalAnswer: 'Qué tal',
            conciseExplanationId: 'Kata tanya dalam bahasa Spanyol selalu membawa tanda aksen di huruf vokalnya: "Qué".'
          }
        ]
      }
    ]
  },
  {
    id: 'es-u1',
    language: 'es',
    level: 'A1.2',
    order: 2,
    title: 'Unit 2: Kafe Madrid & Restoran',
    description: 'Memesan sarapan khas Spanyol, meminta tagihan makan dengan sopan, dan memuji rasa makanan.',
    guidebook: {
      grammarFocus:
        'Di Spanyol, "¿Me pones...?" (tolong buatkan/berikan saya...) terdengar sangat alami di kafe dan bar tapas.',
      culturalNote:
        'Pelayan di Spanyol biasanya tidak akan langsung membawa tagihan sebelum kamu memintanya ("La cuenta, por favor"), supaya tamu tidak merasa diusir.',
      keyPhrases: [
        { phrase: '¿Me pones un café con leche?', meaningId: 'Tolong satu kopi susu, ya?' },
        { phrase: 'La cuenta cuando puedas', meaningId: 'Tagihannya saat kamu sempat' },
        { phrase: '¡Estaba muy rico!', meaningId: 'Tadi enak sekali!' }
      ]
    },
    lessons: [
      {
        id: 'es-u1-l1',
        unitId: 'es-u1',
        language: 'es',
        order: 1,
        title: 'Sarapan di Kafe Madrid',
        topicNote: 'Memesan dengan pola alami "Me pones..."',
        culturalTip:
          'Sarapan klasik di kafe Spanyol adalah "café con leche" (kopi susu) dan "tostada con tomate" (roti panggang tomat).',
        estimatedMinutes: 3,
        xpReward: 40,
        passageTitle: 'Duduk di teras kafe pagi hari',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Camarero',
            text: '¡Buenos días! ¿Qué te pongo hoy?',
            translationId: 'Selamat pagi! Mau pesan apa hari ini?',
            highlightTerms: ['¿Qué te pongo']
          },
          {
            speaker: 'Arif',
            text: 'Hola, ¿me pones un café con leche y una tostada, por favor?',
            translationId: 'Halo, tolong buatkan satu kopi susu dan satu roti panggang, ya?',
            highlightTerms: ['me pones']
          },
          {
            speaker: 'Camarero',
            text: 'Claro, enseguida te lo traigo.',
            translationId: 'Tentu, sebentar lagi saya bawakan.',
            highlightTerms: ['enseguida']
          }
        ],
        newVocab: [
          {
            id: 'es-v-me-pones',
            language: 'es',
            term: 'me pones',
            pronunciation: 'me po-nes',
            contextClue: 'Ungkapan santai khas Spanyol saat memesan kopi dan roti di kafe.',
            meaningId: 'tolong buatkan/berikan saya',
            exampleSentence: '¿Me pones un vaso de agua, por favor?',
            exampleTranslationId: 'Tolong berikan saya segelas air, ya?',
            unitId: 'es-u1',
            lessonId: 'es-u1-l1'
          },
          {
            id: 'es-v-que-te-pongo',
            language: 'es',
            term: '¿Qué te pongo',
            pronunciation: 'ke te pong-go',
            contextClue: 'Pertanyaan pembuka pelayan kafe sebelum mencatat pesananmu.',
            meaningId: 'Mau pesan apa?',
            exampleSentence: 'Hola amigo, ¿qué te pongo?',
            exampleTranslationId: 'Halo kawan, mau pesan apa?',
            unitId: 'es-u1',
            lessonId: 'es-u1-l1'
          },
          {
            id: 'es-v-enseguida',
            language: 'es',
            term: 'enseguida',
            pronunciation: 'en-se-gi-da',
            contextClue: 'Menunjukkan seberapa cepat pelayan akan mengantar kopi.',
            meaningId: 'segera / sebentar lagi',
            exampleSentence: 'Enseguida vuelvo con la cuenta.',
            exampleTranslationId: 'Sebentar lagi saya kembali membawa tagihan.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l1'
          }
        ],
        challenges: [
          {
            id: 'es-u1-l1-c1',
            kind: 'mcq',
            promptId: 'Pelayan berkata "Claro, enseguida te lo traigo." Apa arti "enseguida"?',
            contextSnippet: 'Camarero: Claro, enseguida te lo traigo.',
            targetVocabId: 'es-v-enseguida',
            options: [
              'Sebentar lagi / segera',
              'Setelah makan malam',
              'Di meja sebelah',
              'Tanpa tambahan gula'
            ],
            acceptedAnswers: ['Sebentar lagi / segera'],
            naturalAnswer: 'Sebentar lagi / segera',
            conciseExplanationId: '"Enseguida" sangat sering terdengar di kafe atau toko Spanyol untuk meyakinkan pelanggan bahwa pesanan segera datang.'
          },
          {
            id: 'es-u1-l1-c2',
            kind: 'build',
            promptId: 'Susun pesanan santai: "Tolong buatkan saya satu kopi susu, ya?"',
            targetVocabId: 'es-v-me-pones',
            wordBank: ['¿Me', 'pones', 'un', 'café', 'con', 'leche,', 'por', 'favor?'],
            acceptedAnswers: ['¿Me pones un café con leche, por favor?', 'Me pones un café con leche, por favor?'],
            naturalAnswer: '¿Me pones un café con leche, por favor?',
            conciseExplanationId: 'Di Spanyol, "¿Me pones...?" terdengar jauh lebih alami di kafe dibanding kalimat buku teks yang terlalu kaku.'
          },
          {
            id: 'es-u1-l1-c3',
            kind: 'type',
            promptId: 'Ketik kata bahasa Spanyol (1 kata) yang berarti "segera / sebentar lagi".',
            contextSnippet: 'Claro, _____ te lo traigo.',
            targetVocabId: 'es-v-enseguida',
            acceptedAnswers: ['enseguida'],
            naturalAnswer: 'enseguida',
            conciseExplanationId: 'Ditulis satu kata tanpa spasi: "enseguida".'
          }
        ]
      },
      {
        id: 'es-u1-l2',
        unitId: 'es-u1',
        language: 'es',
        order: 2,
        title: 'Meminta Tagihan Makan',
        topicNote: 'Menyelesaikan makan dengan sopan di restoran',
        culturalTip:
          'Menambahkan "cuando puedas" (saat kamu sempat) menunjukkan kesopanan ekstra kepada pelayan yang sibuk.',
        estimatedMinutes: 3,
        xpReward: 45,
        passageTitle: 'Selesai makan malam',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Tamu',
            text: 'Disculpa, ¿nos traes la cuenta cuando puedas?',
            translationId: 'Permisi, boleh bawakan tagihan saat kamu sempat?',
            highlightTerms: ['la cuenta', 'cuando puedas']
          },
          {
            speaker: 'Pelayan',
            text: 'Sí, claro. ¿Estaba todo rico?',
            translationId: 'Ya, tentu. Apakah semuanya enak?',
            highlightTerms: ['rico']
          },
          {
            speaker: 'Tamu',
            text: 'Sí, buenísimo. Muchas gracias.',
            translationId: 'Ya, enak sekali. Terima kasih banyak.',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'es-v-la-cuenta',
            language: 'es',
            term: 'la cuenta',
            pronunciation: 'la kwen-ta',
            contextClue: 'Kertas rincian total harga yang diminta tamu setelah makan.',
            meaningId: 'tagihan / bon makan',
            exampleSentence: 'La cuenta, por favor.',
            exampleTranslationId: 'Tagihannya, tolong.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l2'
          },
          {
            id: 'es-v-cuando-puedas',
            language: 'es',
            term: 'cuando puedas',
            pronunciation: 'kwan-do pwe-das',
            contextClue: 'Tambahan kalimat sopan agar tidak terkesan memburu-buru pelayan.',
            meaningId: 'saat kamu sempat / tidak perlu buru-buru',
            exampleSentence: 'Llámame cuando puedas.',
            exampleTranslationId: 'Telepon saya saat kamu sempat.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l2'
          },
          {
            id: 'es-v-rico',
            language: 'es',
            term: 'rico',
            pronunciation: 'ri-ko',
            contextClue: 'Dipakai pelayan untuk menanyakan rasa makanan yang baru disantap.',
            meaningId: 'enak / lezat (untuk makanan)',
            exampleSentence: 'Esta sopa está muy rica.',
            exampleTranslationId: 'Sup ini sangat enak.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l2'
          }
        ],
        challenges: [
          {
            id: 'es-u1-l2-c1',
            kind: 'mcq',
            promptId: 'Mengapa tamu menambahkan "cuando puedas" saat meminta tagihan?',
            contextSnippet: '¿Nos traes la cuenta cuando puedas?',
            targetVocabId: 'es-v-cuando-puedas',
            options: [
              'Agar permintaan terdengar sopan dan tidak memburu-buru pelayan',
              'Karena tamu ingin membayar besok',
              'Karena tamu masih mau memesan lagi',
              'Karena dompet tamu tertinggal'
            ],
            acceptedAnswers: ['Agar permintaan terdengar sopan dan tidak memburu-buru pelayan'],
            naturalAnswer: 'Agar permintaan terdengar sopan dan tidak memburu-buru pelayan',
            conciseExplanationId: '"Cuando puedas" (kapan kamu sempat) adalah sentuhan sopan santun yang sangat disukai penutur asli Spanyol.'
          },
          {
            id: 'es-u1-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat singkat: "Tagihannya, tolong."',
            targetVocabId: 'es-v-la-cuenta',
            wordBank: ['La', 'cuenta,', 'por', 'favor.', 'mesa', 'comida'],
            acceptedAnswers: ['La cuenta, por favor.', 'La cuenta por favor'],
            naturalAnswer: 'La cuenta, por favor.',
            conciseExplanationId: 'Frasa pendek ini langsung dipahami di seluruh negara berbahasa Spanyol.'
          },
          {
            id: 'es-u1-l2-c3',
            kind: 'type',
            promptId: 'Lengkapi pujian makanan: "Nasi ini sangat enak" (ketik 1 kata sifat Spanyol).',
            contextSnippet: 'Este arroz está muy _____.',
            targetVocabId: 'es-v-rico',
            acceptedAnswers: ['rico'],
            naturalAnswer: 'rico',
            conciseExplanationId: 'Selain berarti "kaya", kata "rico" adalah kata sehari-hari yang paling umum untuk menyebut makanan enak.'
          }
        ]
      },
      {
        id: 'es-u1-l3',
        unitId: 'es-u1',
        language: 'es',
        order: 3,
        title: 'Membeli Tiket Kereta',
        topicNote: 'Menyebut tiket pulang-pergi dan lama perjalanan',
        culturalTip:
          'Di Spanyol tiket disebut "billete", sedangkan di Amerika Latin lebih umum disebut "boleto".',
        estimatedMinutes: 4,
        xpReward: 50,
        passageTitle: 'Di loket stasiun Atocha',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Penumpang',
            text: 'Buenos días. Quiero un billete de ida y vuelta a Toledo, por favor.',
            translationId: 'Selamat pagi. Saya ingin satu tiket pulang-pergi ke Toledo, tolong.',
            highlightTerms: ['ida y vuelta']
          },
          {
            speaker: 'Petugas',
            text: 'El próximo tren sale a las diez y media. Tarda treinta minutos.',
            translationId: 'Kereta berikutnya berangkat jam setengah sebelas. Perjalanannya memakan waktu tiga puluh menit.',
            highlightTerms: ['El próximo', 'Tarda']
          },
          {
            speaker: 'Penumpang',
            text: 'Perfecto, ese me viene genial.',
            translationId: 'Sempurna, jadwal itu pas sekali buat saya.',
            highlightTerms: ['me viene genial']
          }
        ],
        newVocab: [
          {
            id: 'es-v-ida-vuelta',
            language: 'es',
            term: 'ida y vuelta',
            pronunciation: 'i-da i bwel-ta',
            contextClue: 'Jenis tiket kereta yang mencakup berangkat dan kembali.',
            meaningId: 'pulang-pergi',
            exampleSentence: 'Un billete de ida y vuelta, por favor.',
            exampleTranslationId: 'Satu tiket pulang-pergi, tolong.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l3'
          },
          {
            id: 'es-v-tarda',
            language: 'es',
            term: 'tarda',
            pronunciation: 'tar-da',
            contextClue: 'Kata kerja yang menyebut lama perjalanan tiga puluh menit.',
            meaningId: 'memakan waktu / berlangsung selama',
            exampleSentence: 'El autobús tarda quince minutos.',
            exampleTranslationId: 'Busnya memakan waktu lima belas menit.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l3'
          },
          {
            id: 'es-v-viene-genial',
            language: 'es',
            term: 'me viene genial',
            pronunciation: 'me bye-ne khe-nyal',
            contextClue: 'Tanggapan penumpang karena jam setengah sebelas sangat cocok.',
            meaningId: 'pas sekali / sangat cocok buat saya',
            exampleSentence: 'Quedar el sábado me viene genial.',
            exampleTranslationId: 'Ketemuan hari Sabtu pas sekali buat saya.',
            unitId: 'es-u1',
            lessonId: 'es-u1-l3'
          }
        ],
        challenges: [
          {
            id: 'es-u1-l3-c1',
            kind: 'mcq',
            promptId: 'Apa arti kalimat "El tren tarda treinta minutos"?',
            contextSnippet: 'El próximo tren sale a las diez y media. Tarda treinta minutos.',
            targetVocabId: 'es-v-tarda',
            options: [
              'Perjalanan kereta memakan waktu 30 menit',
              'Kereta terlambat 30 menit',
              'Tiket harus dibeli 30 menit sebelumnya',
              'Kereta berhenti selama 30 menit'
            ],
            acceptedAnswers: ['Perjalanan kereta memakan waktu 30 menit'],
            naturalAnswer: 'Perjalanan kereta memakan waktu 30 menit',
            conciseExplanationId: 'Kata kerja "tardar" dipakai untuk menyatakan berapa lama sebuah perjalanan atau tugas berlangsung.'
          },
          {
            id: 'es-u1-l3-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Satu tiket pulang-pergi ke Toledo."',
            targetVocabId: 'es-v-ida-vuelta',
            wordBank: ['Un', 'billete', 'de', 'ida', 'y', 'vuelta', 'a', 'Toledo.'],
            acceptedAnswers: ['Un billete de ida y vuelta a Toledo.', 'Un billete de ida y vuelta a Toledo'],
            naturalAnswer: 'Un billete de ida y vuelta a Toledo.',
            conciseExplanationId: 'Gunakan "de ida y vuelta" untuk pulang-pergi, atau "solo de ida" jika hanya sekali jalan.'
          },
          {
            id: 'es-u1-l3-c3',
            kind: 'type',
            promptId: 'Ketik frasa Spanyol (3 kata) untuk "pulang-pergi".',
            contextSnippet: 'Quiero un billete de _____.',
            targetVocabId: 'es-v-ida-vuelta',
            acceptedAnswers: ['ida y vuelta'],
            naturalAnswer: 'ida y vuelta',
            conciseExplanationId: '"Ida" berarti pergi dan "vuelta" berarti kembali.'
          }
        ]
      }
    ]
  },
  {
    id: 'es-u2',
    language: 'es',
    level: 'A2',
    order: 3,
    title: 'Unit 3: Akhir Pekan & Kebiasaan',
    description: 'Mengajak teman jalan santai, mengatur janjian bertemu, dan menceritakan kemajuan belajar.',
    guidebook: {
      grammarFocus:
        'Kata kerja "quedar" khusus dipakai untuk janjian bertemu teman ("¿A qué hora quedamos?"). Untuk jalan santai, pasangannya adalah "dar un paseo".',
      culturalNote:
        '"Dar un paseo" (jalan-jalan santai sore hari bersama teman atau keluarga) adalah tradisi harian yang sangat kental di kota-kota Spanyol.',
      keyPhrases: [
        { phrase: '¿Te apetece dar un paseo?', meaningId: 'Kamu mau jalan-jalan santai?' },
        { phrase: '¿A qué hora quedamos?', meaningId: 'Jam berapa kita janjian bertemu?' },
        { phrase: 'Poco a poco entiendo más', meaningId: 'Sedikit demi sedikit saya paham lebih banyak' }
      ]
    },
    lessons: [
      {
        id: 'es-u2-l1',
        unitId: 'es-u2',
        language: 'es',
        order: 1,
        title: 'Mengajak Teman di Akhir Pekan',
        topicNote: 'Memakai "quedar" dan "¿Te apetece?"',
        culturalTip:
          'Gunakan "Oye" (hei / dengar) di awal kalimat untuk memanggil perhatian teman secara akrab.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Pesan singkat Jumat sore',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Carlos',
            text: 'Oye, ¿te apetece dar un paseo por el parque mañana?',
            translationId: 'Hei, kamu mau jalan-jalan santai di taman besok?',
            highlightTerms: ['¿te apetece', 'dar un paseo']
          },
          {
            speaker: 'Lina',
            text: '¡Sí, qué buena idea! ¿A qué hora quedamos?',
            translationId: 'Ya, ide bagus sekali! Jam berapa kita ketemuan?',
            highlightTerms: ['quedamos']
          },
          {
            speaker: 'Carlos',
            text: '¿Quedamos a las once en la entrada norte?',
            translationId: 'Kita ketemu jam sebelas di pintu utara?',
            highlightTerms: []
          }
        ],
        newVocab: [
          {
            id: 'es-v-te-apetece',
            language: 'es',
            term: '¿te apetece',
            pronunciation: 'te a-pe-te-se',
            contextClue: 'Cara hangat Carlos menawarkan jalan santai kepada Lina.',
            meaningId: 'apakah kamu tertarik / ingin',
            exampleSentence: '¿Te apetece tomar un helado?',
            exampleTranslationId: 'Kamu mau makan es krim?',
            unitId: 'es-u2',
            lessonId: 'es-u2-l1'
          },
          {
            id: 'es-v-dar-paseo',
            language: 'es',
            term: 'dar un paseo',
            pronunciation: 'dar un pa-se-o',
            contextClue: 'Aktivitas santai berjalan kaki di taman.',
            meaningId: 'jalan-jalan santai',
            exampleSentence: 'Salimos a dar un paseo después de cenar.',
            exampleTranslationId: 'Kami keluar jalan-jalan santai setelah makan malam.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l1'
          },
          {
            id: 'es-v-quedar',
            language: 'es',
            term: 'quedamos',
            pronunciation: 'ke-da-mos',
            contextClue: 'Kata kerja yang dipakai Lina dan Carlos untuk menyepakati jam bertemu.',
            meaningId: 'kita janjian bertemu',
            exampleSentence: '¿Dónde quedamos esta tarde?',
            exampleTranslationId: 'Di mana kita ketemuan sore ini?',
            unitId: 'es-u2',
            lessonId: 'es-u2-l1'
          }
        ],
        challenges: [
          {
            id: 'es-u2-l1-c1',
            kind: 'mcq',
            promptId: 'Saat teman bertanya "¿A qué hora quedamos?", apa yang sedang dia tanyakan?',
            contextSnippet: 'Lina: ¡Sí, qué buena idea! ¿A qué hora quedamos?',
            targetVocabId: 'es-v-quedar',
            options: [
              'Jam berapa kita janjian bertemu?',
              'Jam berapa taman itu tutup?',
              'Berapa lama kita akan tinggal di sana?',
              'Siapa saja yang ikut pergi?'
            ],
            acceptedAnswers: ['Jam berapa kita janjian bertemu?'],
            naturalAnswer: 'Jam berapa kita janjian bertemu?',
            conciseExplanationId: 'Kata kerja "quedar" adalah kata wajib di Spanyol untuk menyebut janjian bertemu dengan teman.'
          },
          {
            id: 'es-u2-l1-c2',
            kind: 'build',
            promptId: 'Susun ajakan: "Kamu mau jalan-jalan santai besok?"',
            targetVocabId: 'es-v-dar-paseo',
            wordBank: ['¿Te', 'apetece', 'dar', 'un', 'paseo', 'mañana?', 'hacer'],
            acceptedAnswers: ['¿Te apetece dar un paseo mañana?', 'Te apetece dar un paseo mañana?'],
            naturalAnswer: '¿Te apetece dar un paseo mañana?',
            conciseExplanationId: 'Pasangan kata alami untuk jalan santai adalah "dar un paseo" (memberi satu jalan-jalan), bukan "hacer un paseo".'
          },
          {
            id: 'es-u2-l1-c3',
            kind: 'type',
            promptId: 'Ketik kata kerja Spanyol (1 kata) untuk "kita janjian bertemu".',
            contextSnippet: '¿A qué hora _____ mañana?',
            targetVocabId: 'es-v-quedar',
            acceptedAnswers: ['quedamos'],
            naturalAnswer: 'quedamos',
            conciseExplanationId: 'Akhiran "-amos" pada "quedamos" menunjukkan subjek "kita" (nosotros).'
          }
        ]
      },
      {
        id: 'es-u2-l2',
        unitId: 'es-u2',
        language: 'es',
        order: 2,
        title: 'Menceritakan Kemajuan Belajar',
        topicNote: 'Menyampaikan tantangan awal dan progres bertahap',
        culturalTip:
          'Ungkapan "poco a poco" (sedikit demi sedikit) sangat sering dipakai untuk menyemangati diri saat belajar hal baru.',
        estimatedMinutes: 4,
        xpReward: 55,
        passageTitle: 'Catatan singkat pembelajar bahasa',
        passageType: 'paragraf',
        lines: [
          {
            speaker: 'Catatan',
            text: 'Al principio me costaba entender las conversaciones rápidas.',
            translationId: 'Pada awalnya saya kesulitan memahami percakapan yang cepat.',
            highlightTerms: ['Al principio', 'me costaba']
          },
          {
            speaker: 'Catatan',
            text: 'Sin embargo, ahora leo un diálogo corto cada mañana y poco a poco entiendo mucho más.',
            translationId: 'Namun, sekarang saya membaca satu dialog pendek setiap pagi dan sedikit demi sedikit paham jauh lebih banyak.',
            highlightTerms: ['Sin embargo', 'poco a poco']
          }
        ],
        newVocab: [
          {
            id: 'es-v-al-principio',
            language: 'es',
            term: 'Al principio',
            pronunciation: 'al prin-si-pyo',
            contextClue: 'Menceritakan kondisi saat pertama kali mulai belajar.',
            meaningId: 'Pada awalnya',
            exampleSentence: 'Al principio todo parece difícil.',
            exampleTranslationId: 'Pada awalnya semua tampak sulit.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l2'
          },
          {
            id: 'es-v-sin-embargo',
            language: 'es',
            term: 'Sin embargo',
            pronunciation: 'sin em-bar-go',
            contextClue: 'Penghubung kontras antara kesulitan awal dan kemajuan sekarang.',
            meaningId: 'Namun / meskipun demikian',
            exampleSentence: 'Estaba cansado; sin embargo, terminé el libro.',
            exampleTranslationId: 'Saya lelah; namun, saya menyelesaikan bukunya.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l2'
          },
          {
            id: 'es-v-poco-a-poco',
            language: 'es',
            term: 'poco a poco',
            pronunciation: 'po-ko a po-ko',
            contextClue: 'Menggambarkan perkembangan pemahaman yang bertahap setiap pagi.',
            meaningId: 'sedikit demi sedikit / bertahap',
            exampleSentence: 'Poco a poco hablo con más confianza.',
            exampleTranslationId: 'Sedikit demi sedikit saya berbicara lebih percaya diri.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l2'
          }
        ],
        challenges: [
          {
            id: 'es-u2-l2-c1',
            kind: 'mcq',
            promptId: 'Apa fungsi frasa "Sin embargo" di kalimat kedua?',
            contextSnippet: 'Sin embargo, ahora leo un diálogo corto cada mañana...',
            targetVocabId: 'es-v-sin-embargo',
            options: [
              'Menunjukkan perubahan atau perbandingan yang berlawanan (Namun)',
              'Menyebutkan alasan utama (Karena)',
              'Mengakhiri sebuah surat (Salam)',
              'Menanyakan lokasi (Di mana)'
            ],
            acceptedAnswers: ['Menunjukkan perubahan atau perbandingan yang berlawanan (Namun)'],
            naturalAnswer: 'Menunjukkan perubahan atau perbandingan yang berlawanan (Namun)',
            conciseExplanationId: '"Sin embargo" adalah penghubung alami yang setara dengan "namun" atau "however".'
          },
          {
            id: 'es-u2-l2-c2',
            kind: 'build',
            promptId: 'Susun kalimat: "Sedikit demi sedikit saya paham lebih banyak."',
            targetVocabId: 'es-v-poco-a-poco',
            wordBank: ['Poco', 'a', 'poco', 'entiendo', 'mucho', 'más.', 'menos'],
            acceptedAnswers: ['Poco a poco entiendo mucho más.', 'Poco a poco entiendo mucho más'],
            naturalAnswer: 'Poco a poco entiendo mucho más.',
            conciseExplanationId: 'Subjek "yo" (saya) biasanya tidak perlu ditulis karena sudah jelas dari akhiran "-o" pada "entiendo".'
          },
          {
            id: 'es-u2-l2-c3',
            kind: 'type',
            promptId: 'Ketik frasa Spanyol (2 kata) untuk "Pada awalnya".',
            contextSnippet: '_____ me costaba hablar rápido.',
            targetVocabId: 'es-v-al-principio',
            acceptedAnswers: ['Al principio', 'al principio'],
            naturalAnswer: 'Al principio',
            conciseExplanationId: '"Al" adalah gabungan wajib dari "a + el", jadi selalu ditulis "Al principio".'
          }
        ]
      },
      {
        id: 'es-u2-l3',
        unitId: 'es-u2',
        language: 'es',
        order: 3,
        title: 'Mengungkapkan Pendapat Santai',
        topicNote: 'Menyampaikan pendapat dengan "Creo que..."',
        culturalTip:
          'Memulai pendapat dengan "Para mí" atau "Creo que" membuat percakapan terdengar sopan dan terbuka.',
        estimatedMinutes: 4,
        xpReward: 60,
        passageTitle: 'Berdiskusi soal film di kafe',
        passageType: 'dialog',
        lines: [
          {
            speaker: 'Elena',
            text: '¿Qué te pareció la película de anoche?',
            translationId: 'Bagaimana pendapatmu tentang film tadi malam?',
            highlightTerms: ['¿Qué te pareció']
          },
          {
            speaker: 'Mateo',
            text: 'Creo que la historia es muy interesante, aunque un poco larga.',
            translationId: 'Menurut saya ceritanya sangat menarik, meskipun agak panjang.',
            highlightTerms: ['Creo que', 'aunque']
          },
          {
            speaker: 'Elena',
            text: 'Estoy de acuerdo contigo. La música era increíble.',
            translationId: 'Saya setuju denganmu. Musiknya luar biasa.',
            highlightTerms: ['Estoy de acuerdo']
          }
        ],
        newVocab: [
          {
            id: 'es-v-creo-que',
            language: 'es',
            term: 'Creo que',
            pronunciation: 'kre-o ke',
            contextClue: 'Pembuka kalimat Mateo saat menyampaikan pendapatnya.',
            meaningId: 'Menurut saya / saya rasa',
            exampleSentence: 'Creo que es una buena idea.',
            exampleTranslationId: 'Menurut saya itu ide yang bagus.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l3'
          },
          {
            id: 'es-v-aunque',
            language: 'es',
            term: 'aunque',
            pronunciation: 'aung-ke',
            contextClue: 'Menghubungkan pujian film dengan catatan bahwa durasinya agak panjang.',
            meaningId: 'meskipun / walaupun',
            exampleSentence: 'Salimos a caminar aunque hace frío.',
            exampleTranslationId: 'Kami keluar berjalan meskipun dingin.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l3'
          },
          {
            id: 'es-v-de-acuerdo',
            language: 'es',
            term: 'Estoy de acuerdo',
            pronunciation: 'es-toi de a-kwer-do',
            contextClue: 'Cara Elena menyatakan persetujuan terhadap pendapat Mateo.',
            meaningId: 'Saya setuju',
            exampleSentence: 'Estoy de acuerdo con tu plan.',
            exampleTranslationId: 'Saya setuju dengan rencanamu.',
            unitId: 'es-u2',
            lessonId: 'es-u2-l3'
          }
        ],
        challenges: [
          {
            id: 'es-u2-l3-c1',
            kind: 'mcq',
            promptId: 'Jika rekan berkata "Estoy de acuerdo contigo", apa maksudnya?',
            contextSnippet: 'Elena: Estoy de acuerdo contigo.',
            targetVocabId: 'es-v-de-acuerdo',
            options: [
              'Dia setuju dengan pendapatmu',
              'Dia ingin pulang lebih cepat',
              'Dia lupa nama filmnya',
              'Dia mau memesan makanan lain'
            ],
            acceptedAnswers: ['Dia setuju dengan pendapatmu'],
            naturalAnswer: 'Dia setuju dengan pendapatmu',
            conciseExplanationId: '"Estar de acuerdo" adalah ungkapan baku untuk menyatakan setuju (bukan "yo acuerdo").'
          },
          {
            id: 'es-u2-l3-c2',
            kind: 'build',
            promptId: 'Susun pendapat: "Menurut saya itu ide yang bagus."',
            targetVocabId: 'es-v-creo-que',
            wordBank: ['Creo', 'que', 'es', 'una', 'buena', 'idea.', 'aunque'],
            acceptedAnswers: ['Creo que es una buena idea.', 'Creo que es una buena idea'],
            naturalAnswer: 'Creo que es una buena idea.',
            conciseExplanationId: 'Gunakan "Creo que" diikuti pernyataanmu langsung tanpa koma.'
          },
          {
            id: 'es-u2-l3-c3',
            kind: 'type',
            promptId: 'Ketik kata sambung Spanyol (1 kata) yang berarti "meskipun".',
            contextSnippet: 'Es interesante, _____ un poco larga.',
            targetVocabId: 'es-v-aunque',
            acceptedAnswers: ['aunque'],
            naturalAnswer: 'aunque',
            conciseExplanationId: '"Aunque" praktis dipakai untuk menyampaikan pendapat yang seimbang.'
          }
        ]
      }
    ]
  }
];
