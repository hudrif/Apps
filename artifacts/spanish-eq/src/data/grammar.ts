export type Level = "Beginner" | "Intermediate" | "Advanced";

export interface GrammarExample {
  spanish: string;
  english: string;
  note?: string;
}

export interface GrammarSection {
  heading: string;
  body: string;
  examples?: GrammarExample[];
  table?: { headers: string[]; rows: string[][] };
}

export interface Exercise {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface GrammarTopic {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  level: Level;
  description: string;
  sections: GrammarSection[];
  exercises: Exercise[];
}

export const grammarTopics: GrammarTopic[] = [
  // ─── 1. Nouns & Gender ──────────────────────────────────────────────────
  {
    id: "nouns-gender",
    emoji: "🏷️",
    title: "Nouns & Gender",
    subtitle: "Every noun is masculine or feminine",
    level: "Beginner",
    description: "In Spanish, every noun has a gender — masculine or feminine — which affects the articles and adjectives you use with it.",
    sections: [
      {
        heading: "The basic rule",
        body: "Most nouns ending in -o are masculine; most ending in -a are feminine. There are exceptions, but this covers the majority of words you'll encounter.",
        examples: [
          { spanish: "el mercado", english: "the market (masc.)", note: "ends in -o" },
          { spanish: "la selva", english: "the jungle (fem.)", note: "ends in -a" },
          { spanish: "el barco", english: "the boat (masc.)" },
          { spanish: "la malaria", english: "malaria (fem.)" },
        ],
      },
      {
        heading: "Common exceptions",
        body: "Some nouns break the pattern. These must simply be memorized.",
        examples: [
          { spanish: "el día", english: "the day (masc.)", note: "-a but masculine" },
          { spanish: "el mapa", english: "the map (masc.)", note: "-a but masculine" },
          { spanish: "la mano", english: "the hand (fem.)", note: "-o but feminine" },
          { spanish: "el problema", english: "the problem (masc.)", note: "-a but masculine" },
        ],
      },
      {
        heading: "Plural forms",
        body: "Add -s to nouns ending in a vowel, and -es to nouns ending in a consonant.",
        table: {
          headers: ["Singular", "Plural", "Meaning"],
          rows: [
            ["el taxi", "los taxis", "taxi / taxis"],
            ["la tienda", "las tiendas", "shop / shops"],
            ["el jefe", "los jefes", "boss / bosses"],
            ["la ciudad", "las ciudades", "city / cities"],
          ],
        },
      },
      {
        heading: "In Equatorial Guinea",
        body: "You'll hear many Spanish nouns mixed with Fang loanwords. These borrowings usually get masculine gender by default when speakers treat them as Spanish nouns — e.g. 'el mboa', 'el ngui'.",
      },
    ],
    exercises: [
      {
        id: 1,
        question: "Which article goes with 'mercado' (market)?",
        options: ["el mercado", "la mercado", "los mercado", "las mercado"],
        answer: "el mercado",
        explanation: "'Mercado' ends in -o, so it is masculine → el mercado.",
      },
      {
        id: 2,
        question: "Which article goes with 'selva' (jungle)?",
        options: ["el selva", "la selva", "los selva", "un selva"],
        answer: "la selva",
        explanation: "'Selva' ends in -a, so it is feminine → la selva.",
      },
      {
        id: 3,
        question: "'La mano' — why is 'mano' feminine even though it ends in -o?",
        options: [
          "It is an exception that must be memorized",
          "All body parts are feminine",
          "It ends in a vowel",
          "It came from a Fang word",
        ],
        answer: "It is an exception that must be memorized",
        explanation: "'Mano' is one of the most common exceptions — it ends in -o but is feminine. This is just memorized.",
      },
      {
        id: 4,
        question: "What is the plural of 'la ciudad' (city)?",
        options: ["las ciudads", "las ciudades", "los ciudades", "las ciudad"],
        answer: "las ciudades",
        explanation: "'Ciudad' ends in a consonant (-d), so add -es → ciudades. It stays feminine: las ciudades.",
      },
      {
        id: 5,
        question: "Choose the correct article: ___ problema (problem).",
        options: ["la", "el", "las", "una"],
        answer: "el",
        explanation: "'Problema' ends in -a but is one of several Greek-origin words that are masculine → el problema.",
      },
      {
        id: 6,
        question: "Which sentence uses gender correctly?",
        options: [
          "El barco es grande.",
          "La barco es grande.",
          "El selva es verde.",
          "La mercado está abierto.",
        ],
        answer: "El barco es grande.",
        explanation: "'Barco' (-o) is masculine → el barco. 'Selva' (-a) is feminine → la selva. 'Mercado' (-o) is masculine → el mercado.",
      },
    ],
  },

  // ─── 2. Articles ────────────────────────────────────────────────────────
  {
    id: "articles",
    emoji: "📖",
    title: "Articles",
    subtitle: "Definite and indefinite — el, la, un, una",
    level: "Beginner",
    description: "Spanish has four definite articles (the) and four indefinite articles (a/an, some), all agreeing in gender and number with the noun.",
    sections: [
      {
        heading: "Definite articles (the)",
        body: "Use definite articles when talking about a specific thing that is already known to the listener.",
        table: {
          headers: ["", "Singular", "Plural"],
          rows: [
            ["Masculine", "el", "los"],
            ["Feminine", "la", "las"],
          ],
        },
        examples: [
          { spanish: "el barco sale a las ocho", english: "the boat leaves at eight" },
          { spanish: "las tiendas están cerradas", english: "the shops are closed" },
        ],
      },
      {
        heading: "Indefinite articles (a / some)",
        body: "Use indefinite articles when introducing a noun for the first time or referring to any one of a category.",
        table: {
          headers: ["", "Singular", "Plural"],
          rows: [
            ["Masculine", "un", "unos"],
            ["Feminine", "una", "unas"],
          ],
        },
        examples: [
          { spanish: "quiero un café", english: "I want a coffee" },
          { spanish: "hay unas tiendas buenas en Malabo", english: "there are some good shops in Malabo" },
        ],
      },
      {
        heading: "When to omit the article",
        body: "In Spanish, you drop the article when stating someone's profession after ser, and with the days of the week after 'hoy es'.",
        examples: [
          { spanish: "Soy médico.", english: "I am a doctor. (no 'un')", note: "after ser + profession" },
          { spanish: "Hoy es lunes.", english: "Today is Monday. (no 'el')" },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "Fill in: ___ mercado está abierto. (The market is open.)",
        options: ["Un", "El", "La", "Los"],
        answer: "El",
        explanation: "'Mercado' is masculine singular and we're talking about a specific market → El.",
      },
      {
        id: 2,
        question: "Fill in: Quiero ___ agua de coco. (I want a coconut water.)",
        options: ["el", "un", "una", "la"],
        answer: "una",
        explanation: "'Agua' is feminine (despite starting with 'a-'), so indefinite singular is 'una'. (Note: 'el agua' is used for definite because of the stressed 'a' sound, but 'una agua' is used for indefinite in informal speech.)",
      },
      {
        id: 3,
        question: "Which is correct: 'I am a teacher' in Spanish?",
        options: ["Soy un profesor.", "Soy profesor.", "Soy el profesor.", "Soy una profesor."],
        answer: "Soy profesor.",
        explanation: "After 'ser' + profession, the article is dropped in Spanish: 'Soy profesor.'",
      },
      {
        id: 4,
        question: "Fill in: ___ tiendas están cerradas hoy. (The shops are closed today.)",
        options: ["La", "El", "Unas", "Las"],
        answer: "Las",
        explanation: "'Tiendas' is feminine plural → las tiendas.",
      },
      {
        id: 5,
        question: "Choose the correct sentence.",
        options: [
          "El barcos salen.",
          "Los barcos salen.",
          "Las barcos salen.",
          "Un barcos salen.",
        ],
        answer: "Los barcos salen.",
        explanation: "'Barcos' is masculine plural → los barcos.",
      },
    ],
  },

  // ─── 3. Present Tense ───────────────────────────────────────────────────
  {
    id: "present-tense",
    emoji: "🔄",
    title: "Present Tense",
    subtitle: "Regular -ar, -er, and -ir verbs",
    level: "Beginner",
    description: "The present tense describes what is happening now or what happens regularly. Regular verbs follow predictable patterns based on their ending.",
    sections: [
      {
        heading: "-AR verbs (hablar — to speak)",
        body: "Remove -ar and add the endings: -o, -as, -a, -amos, -áis, -an.",
        table: {
          headers: ["Person", "Ending", "Example"],
          rows: [
            ["yo (I)", "-o", "hablo"],
            ["tú (you)", "-as", "hablas"],
            ["él/ella (he/she)", "-a", "habla"],
            ["nosotros (we)", "-amos", "hablamos"],
            ["vosotros (you all)", "-áis", "habláis"],
            ["ellos (they)", "-an", "hablan"],
          ],
        },
        examples: [
          { spanish: "Hablo español y un poco de fang.", english: "I speak Spanish and a little Fang." },
          { spanish: "¿Hablas portugués?", english: "Do you speak Portuguese?", note: "Portuguese is also spoken in EQ" },
        ],
      },
      {
        heading: "-ER verbs (comer — to eat)",
        body: "Remove -er and add: -o, -es, -e, -emos, -éis, -en.",
        table: {
          headers: ["Person", "Ending", "Example"],
          rows: [
            ["yo", "-o", "como"],
            ["tú", "-es", "comes"],
            ["él/ella", "-e", "come"],
            ["nosotros", "-emos", "comemos"],
            ["vosotros", "-éis", "coméis"],
            ["ellos", "-en", "comen"],
          ],
        },
        examples: [
          { spanish: "Comemos malanga todos los días.", english: "We eat taro root every day." },
        ],
      },
      {
        heading: "-IR verbs (vivir — to live)",
        body: "Remove -ir and add: -o, -es, -e, -imos, -ís, -en.",
        table: {
          headers: ["Person", "Ending", "Example"],
          rows: [
            ["yo", "-o", "vivo"],
            ["tú", "-es", "vives"],
            ["él/ella", "-e", "vive"],
            ["nosotros", "-imos", "vivimos"],
            ["vosotros", "-ís", "vivís"],
            ["ellos", "-en", "viven"],
          ],
        },
        examples: [
          { spanish: "Vivo en Malabo.", english: "I live in Malabo." },
          { spanish: "¿Dónde vives?", english: "Where do you live?" },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "What is the 'yo' form of 'trabajar' (to work)?",
        options: ["trabajas", "trabaja", "trabajo", "trabajamos"],
        answer: "trabajo",
        explanation: "'Trabajar' is an -AR verb. Yo form: remove -ar → trabaj + o = trabajo.",
      },
      {
        id: 2,
        question: "Tú ___ (comer) mucho pescado. (You eat a lot of fish.)",
        options: ["como", "comemos", "comes", "comen"],
        answer: "comes",
        explanation: "'Comer' is -ER. Tú form: com + es = comes.",
      },
      {
        id: 3,
        question: "Nosotros ___ (vivir) en Bata. (We live in Bata.)",
        options: ["vivimos", "viven", "vivís", "vivo"],
        answer: "vivimos",
        explanation: "'Vivir' is -IR. Nosotros form: viv + imos = vivimos.",
      },
      {
        id: 4,
        question: "Ella ___ (comprar) frutas en el mercado. (She buys fruit at the market.)",
        options: ["compro", "compras", "compran", "compra"],
        answer: "compra",
        explanation: "'Comprar' is -AR. Él/ella form: compr + a = compra.",
      },
      {
        id: 5,
        question: "Ellos ___ (beber) agua de coco. (They drink coconut water.)",
        options: ["bebo", "bebéis", "beben", "bebe"],
        answer: "beben",
        explanation: "'Beber' is -ER. Ellos form: beb + en = beben.",
      },
      {
        id: 6,
        question: "Which sentence is grammatically correct?",
        options: [
          "Yo hablamos español.",
          "Tú habla español.",
          "Él habla español.",
          "Nosotros hablan español.",
        ],
        answer: "Él habla español.",
        explanation: "Él/ella takes the -a ending for -AR verbs: él habla.",
      },
    ],
  },

  // ─── 4. Ser vs Estar ────────────────────────────────────────────────────
  {
    id: "ser-estar",
    emoji: "⚖️",
    title: "Ser vs Estar",
    subtitle: "Two ways to say 'to be'",
    level: "Beginner",
    description: "Spanish has two verbs meaning 'to be': ser and estar. Choosing correctly is one of the most important skills in Spanish.",
    sections: [
      {
        heading: "Ser — permanent or defining traits",
        body: "Use 'ser' for identity, origin, nationality, profession, time, and characteristics that define what something fundamentally is.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["soy", "eres", "es", "somos", "son"]],
        },
        examples: [
          { spanish: "Soy de Guinea Ecuatorial.", english: "I am from Equatorial Guinea.", note: "origin" },
          { spanish: "Ella es profesora.", english: "She is a teacher.", note: "profession" },
          { spanish: "El fang es una lengua africana.", english: "Fang is an African language.", note: "definition" },
          { spanish: "Son las tres de la tarde.", english: "It is three in the afternoon.", note: "time" },
        ],
      },
      {
        heading: "Estar — temporary states and location",
        body: "Use 'estar' for emotions, health, conditions, and physical location — things that can change.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["estoy", "estás", "está", "estamos", "están"]],
        },
        examples: [
          { spanish: "Estoy cansado por el calor.", english: "I am tired from the heat.", note: "temporary state" },
          { spanish: "El mercado está cerrado.", english: "The market is closed.", note: "condition" },
          { spanish: "Malabo está en la isla de Bioko.", english: "Malabo is on Bioko island.", note: "location" },
          { spanish: "¿Cómo estás?", english: "How are you?", note: "current state" },
        ],
      },
      {
        heading: "The trick with adjectives",
        body: "Some adjectives change meaning depending on whether you use ser or estar.",
        table: {
          headers: ["Adjective", "With ser", "With estar"],
          rows: [
            ["listo", "es listo = he is clever", "está listo = he is ready"],
            ["malo", "es malo = he is bad (person)", "está malo = he is ill"],
            ["aburrido", "es aburrido = he is boring", "está aburrido = he is bored"],
          ],
        },
      },
    ],
    exercises: [
      {
        id: 1,
        question: "Malabo ___ la capital de Guinea Ecuatorial. (Malabo is the capital.)",
        options: ["está", "estoy", "es", "son"],
        answer: "es",
        explanation: "Being the capital is a defining, permanent characteristic → use 'ser': Malabo es la capital.",
      },
      {
        id: 2,
        question: "Estoy muy cansado — what does this mean?",
        options: ["I am very boring", "I am very tired", "I am very ready", "I am very clever"],
        answer: "I am very tired",
        explanation: "'Cansado' with 'estar' means tired — a temporary state.",
      },
      {
        id: 3,
        question: "El mercado ___ cerrado hoy. (The market is closed today.)",
        options: ["es", "soy", "está", "somos"],
        answer: "está",
        explanation: "'Cerrado' (closed) is a temporary condition → use 'estar': está cerrado.",
      },
      {
        id: 4,
        question: "Yo ___ de Bata. (I am from Bata.)",
        options: ["estoy", "está", "soy", "somos"],
        answer: "soy",
        explanation: "Origin uses 'ser': Yo soy de Bata.",
      },
      {
        id: 5,
        question: "'Él es aburrido' vs 'Él está aburrido' — what's the difference?",
        options: [
          "No difference — both mean 'he is bored'",
          "'Es aburrido' means he is boring; 'está aburrido' means he is bored",
          "'Es aburrido' means he is bored; 'está aburrido' means he is boring",
          "Both mean 'he is tired'",
        ],
        answer: "'Es aburrido' means he is boring; 'está aburrido' means he is bored",
        explanation: "Ser + aburrido = the person's personality is boring. Estar + aburrido = the person currently feels bored.",
      },
      {
        id: 6,
        question: "Which uses ser and estar correctly?",
        options: [
          "Soy cansado y estoy de Malabo.",
          "Estoy de Malabo y soy cansado.",
          "Soy de Malabo y estoy cansado.",
          "Soy cansado y soy de Malabo.",
        ],
        answer: "Soy de Malabo y estoy cansado.",
        explanation: "Origin (de Malabo) → ser. Temporary feeling (cansado) → estar.",
      },
    ],
  },

  // ─── 5. Adjective Agreement ─────────────────────────────────────────────
  {
    id: "adjective-agreement",
    emoji: "🎨",
    title: "Adjective Agreement",
    subtitle: "Adjectives match the noun in gender and number",
    level: "Beginner",
    description: "Unlike English, Spanish adjectives must agree with the noun they describe — changing their ending to match gender (masculine/feminine) and number (singular/plural).",
    sections: [
      {
        heading: "Four-form adjectives",
        body: "Most adjectives have four forms: masculine singular, feminine singular, masculine plural, feminine plural.",
        table: {
          headers: ["", "Singular", "Plural"],
          rows: [
            ["Masculine", "bonito", "bonitos"],
            ["Feminine", "bonita", "bonitas"],
          ],
        },
        examples: [
          { spanish: "El barco bonito", english: "The beautiful boat" },
          { spanish: "La isla bonita", english: "The beautiful island" },
          { spanish: "Los mercados bonitos", english: "The beautiful markets" },
          { spanish: "Las playas bonitas", english: "The beautiful beaches" },
        ],
      },
      {
        heading: "Two-form adjectives",
        body: "Adjectives ending in -e or most consonants only change for number (not gender).",
        table: {
          headers: ["", "Singular", "Plural"],
          rows: [
            ["Masc/Fem", "grande", "grandes"],
            ["Masc/Fem", "verde", "verdes"],
            ["Masc/Fem", "difícil", "difíciles"],
          ],
        },
        examples: [
          { spanish: "El monte grande", english: "The large mountain" },
          { spanish: "La selva grande", english: "The large jungle" },
        ],
      },
      {
        heading: "Position",
        body: "In Spanish, descriptive adjectives usually come AFTER the noun, unlike English.",
        examples: [
          { spanish: "el taxi compartido", english: "the shared taxi (not 'the shared taxi'... wait, this one's the same!)", note: "adjective after noun" },
          { spanish: "la medicina tradicional", english: "traditional medicine", note: "adjective after noun" },
          { spanish: "un hombre bueno", english: "a good man", note: "adjective after noun" },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "La isla ___ (bonito). (The island is beautiful.)",
        options: ["bonito", "bonita", "bonitos", "bonitas"],
        answer: "bonita",
        explanation: "'Isla' is feminine singular → bonita.",
      },
      {
        id: 2,
        question: "Los mercados ___ (grande). (The markets are large.)",
        options: ["grande", "grandes", "granda", "grandas"],
        answer: "grandes",
        explanation: "'Grande' is a two-form adjective — it only changes for number, not gender. Plural → grandes.",
      },
      {
        id: 3,
        question: "Which word order is correct for 'a traditional market'?",
        options: [
          "un tradicional mercado",
          "un mercado tradicional",
          "tradicional un mercado",
          "mercado un tradicional",
        ],
        answer: "un mercado tradicional",
        explanation: "Descriptive adjectives follow the noun in Spanish: mercado tradicional.",
      },
      {
        id: 4,
        question: "Las playas son muy ___ (bonito). (The beaches are very beautiful.)",
        options: ["bonito", "bonita", "bonitas", "bonitos"],
        answer: "bonitas",
        explanation: "'Playas' is feminine plural → bonitas.",
      },
      {
        id: 5,
        question: "El café ___ (negro) es muy fuerte. (The black coffee is very strong.)",
        options: ["negra", "negro", "negros", "negras"],
        answer: "negro",
        explanation: "'Café' is masculine singular → negro.",
      },
    ],
  },

  // ─── 6. Question Words ──────────────────────────────────────────────────
  {
    id: "question-words",
    emoji: "❓",
    title: "Question Words",
    subtitle: "Qué, cómo, dónde, cuándo, por qué, quién",
    level: "Beginner",
    description: "Question words (interrogatives) let you ask for specific information. They always carry an accent mark in Spanish.",
    sections: [
      {
        heading: "The core question words",
        body: "All Spanish question words take a written accent mark to distinguish them from their non-question counterparts.",
        table: {
          headers: ["Word", "Meaning", "Example"],
          rows: [
            ["¿Qué?", "What?", "¿Qué dices? — What are you saying?"],
            ["¿Cómo?", "How?", "¿Cómo te va? — How's it going?"],
            ["¿Dónde?", "Where?", "¿Dónde está el mercado? — Where is the market?"],
            ["¿Cuándo?", "When?", "¿Cuándo sale el barco? — When does the boat leave?"],
            ["¿Por qué?", "Why?", "¿Por qué estás triste? — Why are you sad?"],
            ["¿Quién?", "Who?", "¿Quién es tu jefe? — Who is your boss?"],
            ["¿Cuánto/a?", "How much?", "¿A cuánto está? — How much is it?"],
            ["¿Cuál?", "Which?", "¿Cuál es tu número? — What's your number?"],
          ],
        },
      },
      {
        heading: "Forming questions in Spanish",
        body: "Unlike English, Spanish does not use an auxiliary verb ('do/does') to form questions. Simply invert the subject and verb, or raise your voice.",
        examples: [
          { spanish: "¿Hablas español?", english: "Do you speak Spanish? (lit: Speak you Spanish?)" },
          { spanish: "¿Trabaja aquí?", english: "Does he work here?" },
          { spanish: "¿Cuándo llega el barco?", english: "When does the boat arrive?" },
        ],
      },
      {
        heading: "Por qué vs porque",
        body: "A common confusion: '¿por qué?' (two words, accented) is the question 'why?'. 'Porque' (one word, no accent) is the answer 'because'.",
        examples: [
          { spanish: "¿Por qué no vienes?", english: "Why aren't you coming?" },
          { spanish: "Porque estoy cansado.", english: "Because I am tired." },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "___ está el hospital? (Where is the hospital?)",
        options: ["¿Qué", "¿Cómo", "¿Dónde", "¿Cuándo"],
        answer: "¿Dónde",
        explanation: "'Where' = ¿Dónde? → ¿Dónde está el hospital?",
      },
      {
        id: 2,
        question: "___ sale el barco? (When does the boat leave?)",
        options: ["¿Por qué", "¿Cuándo", "¿Quién", "¿Cuánto"],
        answer: "¿Cuándo",
        explanation: "'When' = ¿Cuándo? → ¿Cuándo sale el barco?",
      },
      {
        id: 3,
        question: "¿___ cuesta el café? (How much does the coffee cost?)",
        options: ["Quién", "Cómo", "Cuánto", "Qué"],
        answer: "Cuánto",
        explanation: "'How much' = ¿Cuánto? → ¿Cuánto cuesta el café?",
      },
      {
        id: 4,
        question: "What is the correct response to '¿Por qué no vienes?'",
        options: [
          "Por qué estoy cansado.",
          "Porque estoy cansado.",
          "Por qué cansado estoy.",
          "Porque cansado soy.",
        ],
        answer: "Porque estoy cansado.",
        explanation: "'Because' in an answer = 'porque' (one word, no accent).",
      },
      {
        id: 5,
        question: "How do you ask 'Do you speak Spanish?' in Spanish?",
        options: [
          "¿Tú hacer hablas español?",
          "¿Hablas español?",
          "¿Tú do hablas español?",
          "¿Hacer hablar español?",
        ],
        answer: "¿Hablas español?",
        explanation: "Spanish doesn't use 'do/does'. Simply use the conjugated verb: ¿Hablas español?",
      },
      {
        id: 6,
        question: "___ es tu jefe? (Who is your boss?)",
        options: ["¿Qué", "¿Cuál", "¿Quién", "¿Cómo"],
        answer: "¿Quién",
        explanation: "'Who' = ¿Quién? → ¿Quién es tu jefe?",
      },
    ],
  },

  // ─── 7. Irregular Verbs ─────────────────────────────────────────────────
  {
    id: "irregular-verbs",
    emoji: "⚡",
    title: "Key Irregular Verbs",
    subtitle: "Ir, tener, hacer, querer, poder",
    level: "Intermediate",
    description: "The most commonly used Spanish verbs are irregular — their stems change in unpredictable ways. You must memorize these, but they appear so often that they quickly become natural.",
    sections: [
      {
        heading: "Ir — to go",
        body: "Ir is completely irregular and is one of the most used verbs in Spanish.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["voy", "vas", "va", "vamos", "van"]],
        },
        examples: [
          { spanish: "Voy al mercado.", english: "I'm going to the market." },
          { spanish: "¿Vamos al barco?", english: "Shall we go to the boat?" },
        ],
      },
      {
        heading: "Tener — to have",
        body: "Tener is used for possession, age, and many common expressions ('tener hambre', 'tener fiebre').",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["tengo", "tienes", "tiene", "tenemos", "tienen"]],
        },
        examples: [
          { spanish: "Tengo fiebre.", english: "I have a fever.", note: "critical health phrase in EQ" },
          { spanish: "¿Tienes cambio?", english: "Do you have change?" },
        ],
      },
      {
        heading: "Hacer — to do / to make",
        body: "Hacer is used for actions and weather expressions.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["hago", "haces", "hace", "hacemos", "hacen"]],
        },
        examples: [
          { spanish: "Hace mucho calor.", english: "It's very hot.", note: "weather expression" },
          { spanish: "¿Qué hacemos hoy?", english: "What are we doing today?" },
        ],
      },
      {
        heading: "Querer — to want / to love",
        body: "Querer is a stem-changing verb: the 'e' changes to 'ie' in most forms.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["quiero", "quieres", "quiere", "queremos", "quieren"]],
        },
        examples: [
          { spanish: "Quiero pollo asado.", english: "I want grilled chicken." },
          { spanish: "¿Qué quieres beber?", english: "What do you want to drink?" },
        ],
      },
      {
        heading: "Poder — to be able to / can",
        body: "Poder is also stem-changing: 'o' becomes 'ue' in most forms.",
        table: {
          headers: ["yo", "tú", "él/ella", "nosotros", "ellos"],
          rows: [["puedo", "puedes", "puede", "podemos", "pueden"]],
        },
        examples: [
          { spanish: "¿Puedes ayudarme?", english: "Can you help me?" },
          { spanish: "No puedo ir hoy.", english: "I can't go today." },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "Yo ___ (ir) al mercado ahora. (I'm going to the market now.)",
        options: ["iro", "vo", "voy", "vay"],
        answer: "voy",
        explanation: "Ir is completely irregular. Yo form = voy.",
      },
      {
        id: 2,
        question: "Tengo fiebre — what does this mean?",
        options: ["I want food", "I have a fever", "I have money", "I am tired"],
        answer: "I have a fever",
        explanation: "'Tener fiebre' = to have a fever. 'Tengo' = I have. Essential health phrase in EQ.",
      },
      {
        id: 3,
        question: "Hace mucho ___ aquí. (It's very hot here.)",
        options: ["sol", "lluvia", "calor", "frío"],
        answer: "calor",
        explanation: "'Hacer calor' is the expression for hot weather: 'hace mucho calor'.",
      },
      {
        id: 4,
        question: "Quiero ___ agua de coco. (I want coconut water.)",
        options: ["quiero", "un", "voy", "tengo"],
        answer: "un",
        explanation: "The sentence already has 'Quiero' (I want). You just need the article: 'Quiero un agua de coco.'",
      },
      {
        id: 5,
        question: "¿___ ayudarme? (Can you help me?)",
        options: ["Puedes", "Puedo", "Puede", "Podemos"],
        answer: "Puedes",
        explanation: "Asking 'you' (tú) → puedes. '¿Puedes ayudarme?'",
      },
      {
        id: 6,
        question: "Nosotros ___ (ir) en barco a Bioko. (We're going by boat to Bioko.)",
        options: ["voy", "van", "vamos", "vas"],
        answer: "vamos",
        explanation: "Ir: nosotros → vamos. '¡Vamos!' also means 'let's go!'",
      },
    ],
  },

  // ─── 8. Commands ────────────────────────────────────────────────────────
  {
    id: "commands",
    emoji: "📢",
    title: "Commands (Imperatives)",
    subtitle: "Giving instructions and directions",
    level: "Intermediate",
    description: "Commands (imperativo) are used to give orders, instructions, or directions — essential for navigating markets, transport, and daily life in EQ.",
    sections: [
      {
        heading: "Informal commands (tú) — affirmative",
        body: "For regular verbs, the informal affirmative command is the same as the él/ella present tense form.",
        table: {
          headers: ["Infinitive", "Command", "Meaning"],
          rows: [
            ["hablar", "¡Habla!", "Speak!"],
            ["comer", "¡Come!", "Eat!"],
            ["venir", "¡Ven!", "Come!"],
            ["ir", "¡Ve!", "Go!"],
          ],
        },
        examples: [
          { spanish: "¡Para aquí!", english: "Stop here!", note: "to a taxi driver" },
          { spanish: "¡Mira, por aquí!", english: "Look, this way!" },
        ],
      },
      {
        heading: "Formal commands (usted)",
        body: "For formal situations, use the subjunctive form: -AR verbs get -e, -ER/-IR verbs get -a.",
        table: {
          headers: ["Infinitive", "Formal command", "Meaning"],
          rows: [
            ["hablar", "¡Hable!", "Speak! (formal)"],
            ["comer", "¡Coma!", "Eat! (formal)"],
            ["pasar", "¡Pase!", "Come in! / Pass!"],
            ["esperar", "¡Espere!", "Wait! (formal)"],
          ],
        },
        examples: [
          { spanish: "¡Espere un momento, por favor!", english: "Wait a moment, please! (formal)" },
          { spanish: "¡Pase, pase!", english: "Come in, come in!", note: "welcoming someone into a home" },
        ],
      },
      {
        heading: "Negative commands",
        body: "For negative commands (don't...), both informal and formal use the subjunctive. Add 'no' before.",
        examples: [
          { spanish: "¡No toques eso!", english: "Don't touch that!" },
          { spanish: "¡No te vayas!", english: "Don't leave!" },
          { spanish: "¡No hable tan rápido!", english: "Don't speak so fast! (formal)" },
        ],
      },
      {
        heading: "Common command phrases in EQ",
        body: "These fixed command expressions come up constantly in everyday Equatoguinean life.",
        examples: [
          { spanish: "¡Oye!", english: "Hey! / Listen!" },
          { spanish: "¡Mira!", english: "Look!" },
          { spanish: "¡Para!", english: "Stop!" },
          { spanish: "¡Dame!", english: "Give me!" },
          { spanish: "¡Ven acá!", english: "Come here!" },
          { spanish: "¡Tranquilo!", english: "Calm down! / Relax!" },
        ],
      },
    ],
    exercises: [
      {
        id: 1,
        question: "How do you tell a taxi driver 'Stop here!' informally?",
        options: ["¡Para aquí!", "¡Paras aquí!", "¡Parar aquí!", "¡Pare aquí usted!"],
        answer: "¡Para aquí!",
        explanation: "Informal tú command of 'parar' = para. '¡Para aquí!' is what you'd shout to a driver.",
      },
      {
        id: 2,
        question: "What does '¡Pase, pase!' mean?",
        options: ["Pass the ball!", "Come in, come in!", "Stop, stop!", "Wait, wait!"],
        answer: "Come in, come in!",
        explanation: "'¡Pase!' is the formal command of 'pasar'. When someone welcomes you into their home in EQ, they say '¡Pase, pase!'",
      },
      {
        id: 3,
        question: "What is the informal command (tú) of 'comer'?",
        options: ["¡Comes!", "¡Comer!", "¡Come!", "¡Coma!"],
        answer: "¡Come!",
        explanation: "Informal command of -ER verbs = él/ella present form: come → ¡Come!",
      },
      {
        id: 4,
        question: "How do you say 'Don't speak so fast!' formally?",
        options: [
          "¡No habla tan rápido!",
          "¡No hablar tan rápido!",
          "¡No hable tan rápido!",
          "¡No hablas tan rápido!",
        ],
        answer: "¡No hable tan rápido!",
        explanation: "Formal negative command of 'hablar' = hable. Add 'no' → ¡No hable tan rápido!",
      },
      {
        id: 5,
        question: "'¡Ven acá!' means:",
        options: ["Go away!", "Come here!", "Sit down!", "Be quiet!"],
        answer: "Come here!",
        explanation: "'Ven' is the irregular informal command of 'venir' (to come). 'Acá' = here.",
      },
    ],
  },
];
