// Theology 3: Church History & Social Teachings of the Catholic Church
// Question Bank, Timeline Events, and Hierarchies (Strictly from Reviewer Pages 3–21)

window.THEOLOGY_DATA = {
  sections: [
    {
      id: "II",
      title: "II. The Early Church & the Roman Era",
      subtitle: "Pentecost, Council of Jerusalem, Periods, Persecutions & Imperial Establishment",
      pages: "pp. 3–7"
    },
    {
      id: "III",
      title: "III. Early Contributions & Monasticism",
      subtitle: "Acceptance ca. 100 AD, Hospitals, Church Hierarchy & Monastic Founders (unnumbered in reviewer)",
      pages: "pp. 7–8"
    },
    {
      id: "IV",
      title: "IV. The Medieval Ages",
      subtitle: "Fall of Rome, Pentarchy, Gregory the Great, Charlemagne, Feudalism, Reforms, Universities & 1054 Schism",
      pages: "pp. 8–11"
    },
    {
      id: "V",
      title: "V. High Middle Ages",
      subtitle: "Crusades, Just War, Inquisition, Magna Carta, Avignon, Western Schism & Science/Humanities",
      pages: "pp. 11–14"
    },
    {
      id: "VI",
      title: "VI. Reformation, Counter-Reformation & 16th Century",
      subtitle: "Luther, Anglicanism, Council of Trent, Gregorian Calendar, Enlightenment, Patronato Real & Reduccion",
      pages: "pp. 14–18"
    },
    {
      id: "VII",
      title: "VII. The Modern Era & Contemporary Times",
      subtitle: "French Revolution, Pius IX & Vatican I, Rerum Novarum, World Wars, Vatican II & Modern Popes",
      pages: "pp. 18–21"
    },
    {
      id: "SUMMARY",
      title: "Closing Summary: Social Teachings (STC)",
      subtitle: "Core principles and themes of the History of Social Teachings",
      pages: "p. 21"
    },
    {
      id: "CROSS_ERA",
      title: "Cross-Era Synthesis & Chronology",
      subtitle: "Multi-century cause-and-effect chains and timeline sequencing",
      pages: "pp. 3–21"
    }
  ],

  questions: [
    // =========================================================================
    // SECTION II: THE EARLY CHURCH & THE ROMAN ERA
    // =========================================================================
    {
      id: "II-01",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "Why is Pentecost (May 15, 33 AD) at the Cenacle considered the 'Birthday of the Church' rather than simply a private gathering of disciples?",
      options: [
        "It marked the Descent of the Holy Spirit 50 days after the Resurrection, empowering the disciples for public preaching, evangelization, and communal life as 'Followers of the way'.",
        "It was the date when the Council of Jerusalem formally admitted Gentile converts without circumcision.",
        "It was the day Emperor Constantine issued the Edict of Milan (313 AD) ending Roman persecution.",
        "It was when St. Ignatius of Antioch first coined the term 'Catholic' to distinguish the Church from sects."
      ],
      correctAnswer: 0,
      explanation: "Pentecost (50 days after the Resurrection, May 15, 33 AD, in the Cenacle) is the Birthday of the Church because the Descent of the Holy Spirit gave the apostles the strength and courage for preaching, miracle works, baptism, and forming the early community. Distractor B (Council of Jerusalem) happened later in response to Gentile resistance; C (313 AD) and D (c. 107 AD) belong to much later centuries.",
      tags: ["Pentecost", "Descent of the Holy Spirit", "Birthday of the Church", "50 days after resurrection", "May 15, 33 AD", "Cenacle", "Followers of the way"]
    },
    {
      id: "II-02",
      section: "II",
      type: "multi",
      difficulty: "hard",
      question: "Which of the following were practices or events empowered by the Holy Spirit in the Early Church according to the reviewer? (Select all that apply)",
      options: [
        "Appointment of the Seven through the laying of the hands to become priests and deacons",
        "Conversion of Saul and miracle works (Simeon/Simon)",
        "Diligent regard to the Apostles' Teaching, Breaking of the Bread, and owning things in common",
        "Baptism to become Christian",
        "Enforcement of Clerical Celibacy and banning of Lay Investiture"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "The reviewer lists all four of the first options as direct fruits of the Holy Spirit's strength in the early Church (p. 3). Option 5 is a distractor from the Gregorian Reform of 1073 AD (Section IV), over a millennium later.",
      tags: ["Appointment of the Seven", "Laying of the hands", "Conversion of Saul", "Simeion", "Baptism", "Breaking of the Bread", "owning things in common", "Apostles' Teaching"]
    },
    {
      id: "II-03",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "What was the primary significance of Antioch in the early resistance and missionary expansion of Christianity?",
      options: [
        "It was the site of the first missions to the Gentiles, where the 'followers of the way' were first called Christians.",
        "It was where the First Crusade failed to capture the city in 1099.",
        "It was the location of the Cenacle where the Holy Spirit descended on May 15, 33 AD.",
        "It was the city where Stephen, the Church's first martyr, was stoned."
      ],
      correctAnswer: 0,
      explanation: "Amid resistances (viewing Christianity as a sect of Judaism and accusations of disloyalty to Mosaic Law), Antioch hosted the first missions to the Gentiles and is where the 'followers of the way' were first called Christians. Distractor B is historically false (First Crusade captured Antioch), C refers to Jerusalem's Cenacle, and D refers to Jerusalem.",
      tags: ["Resistances", "Gentiles", "Antioch", "Christians", "sect of Judaism", "Mosaic Law"]
    },
    {
      id: "II-04",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following is NOT true about First Century Christianity's spread and cultural environment?",
      options: [
        "Christianity spread exclusively southward into Africa and avoided Rome until the 4th century.",
        "It spread from Jerusalem north to Asia Minor, south to the Nile Delta, and west across the Mediterranean to Rome.",
        "Its environments were permeated by Jewish Culture, Greek (Hellenistic) Philosophy, and Roman Religion and Literature.",
        "The preaching that Jesus is God conflicted with the Jewish belief in Monotheism."
      ],
      correctAnswer: 0,
      explanation: "Option A is false: Christianity spread north to Asia Minor, south to the Nile Delta, and west across the Mediterranean to Rome in the first century itself. Options B, C, and D are all directly stated in the reviewer (pp. 3, 5).",
      tags: ["First Century Christianity", "Asia Minor", "Nile Delta", "Rome", "Jewish Culture", "Hellenistic Philosophy", "Roman Religion and Literature", "Monotheism"]
    },
    {
      id: "II-05",
      section: "II",
      type: "multi",
      difficulty: "hard",
      question: "At the Council of Jerusalem, Church leaders ruled that circumcision would NOT be required of Gentiles, yet all Christians were still obliged to follow which Jewish laws? (Select all that apply)",
      options: [
        "Abstinence from any food offered in sacrifice to idols",
        "Abstinence from illicit sexual intercourse",
        "Not taking meat with blood",
        "Not eating meat of strangled animals",
        "Offering incense to the Roman Emperor"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "The Council of Jerusalem waived circumcision for Gentiles but retained four moral/dietary obligations: no food sacrificed to idols, no illicit sexual intercourse, no meat with blood, and no meat of strangled animals (p. 4). Offering incense to the Emperor was a pagan Roman loyalty test under Trajan, never a Jewish law.",
      tags: ["Council of Jerusalem", "Circumcision", "idols", "dietary regulations", "strangled animals"]
    },
    {
      id: "II-06",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "In Acts 2:41–47 (Early Communities of Christians), how did the earliest Jerusalem community balance Jewish and Christian practices?",
      options: [
        "They went to the Temple each day with one heart, while meeting in their houses for the breaking of bread and sharing goods according to each one's need.",
        "They immediately abandoned the Temple and formed isolated monastic communities in Egypt.",
        "They required all 3,000 baptized converts to be circumcised before sharing meals.",
        "They kept private property strictly separate and forbade selling possessions."
      ],
      correctAnswer: 0,
      explanation: "Acts 2:41–47 shows about 3,000 baptized on that day, owning everything in common, selling goods to distribute to each as needed, attending the Temple daily, and breaking bread in houses (p. 4). Monasticism (B) began in 285 AD with St. Anthony; C and D contradict the Council of Jerusalem and Acts 2:44-45.",
      tags: ["Acts 2:42-47", "three thousand", "Temple", "breaking of bread", "owned everything in common"]
    },
    {
      id: "II-07",
      section: "II",
      type: "order",
      difficulty: "hard",
      question: "Put the four canonical Gospels in their standard historical/reviewer order of composition (and note how 1 Thessalonians fits in):",
      items: [
        "1 Thessalonians (Pauline letter, ~50–51 AD)",
        "Gospel of Mark",
        "Gospel of Matthew",
        "Gospel of Luke",
        "Gospel of John"
      ],
      correctAnswer: [
        "1 Thessalonians (Pauline letter, ~50–51 AD)",
        "Gospel of Mark",
        "Gospel of Matthew",
        "Gospel of Luke",
        "Gospel of John"
      ],
      explanation: "The four Gospels follow the sequence Mark -> Matthew -> Luke -> John. (Your reviewer placed 1 Thessalonians between Mark and Matthew, but historically 1 Thessalonians is a Pauline letter written earlier, around 50–51 AD, before the Gospels.)",
      tags: ["Second Century Christianity", "Mark", "1 Thessalonians", "Matthew", "Luke", "John"]
    },
    {
      id: "II-08",
      section: "II",
      type: "fill",
      difficulty: "medium",
      question: "St. Ignatius of Antioch (c. 107) and St. Polycarp (d. 155) described the Church as ________ ('universal'), meaning 'the Church that is everywhere' in contrast to splinter groups and sects.",
      correctAnswer: ["Catholic", "catholic"],
      explanation: "The term 'Catholic' (universal) was used by St. Ignatius of Antioch (c. 107) and St. Polycarp (d. 155) to signify the Church that is everywhere, as opposed to splinter groups and sects (p. 4).",
      tags: ["Catholic", "St. Ignatius of Antioch", "St. Polycarp"]
    },
    {
      id: "II-09",
      section: "II",
      type: "match",
      difficulty: "hard",
      question: "Match each Distinguished Period or text/figure to its correct description from the reviewer:",
      pairs: [
        { left: "The Apostolic Era (30–100 AD)", right: "Period of the 12 Apostles" },
        { left: "The Apostolic Fathers (100–250 AD)", right: "Generation that succeeded or had direct contact with the apostles; bishops replaced apostles" },
        { left: "The Didache", right: "Described in the reviewer as the '2nd most important bible'" },
        { left: "Church Fathers (300 AD)", right: "Gave form to doctrines using Greek philosophy (e.g., Augustine, Basil, Gregory the Great, John Chrysostom)" }
      ],
      explanation: "The reviewer distinguishes three periods (p. 5): Apostolic Era (30–100 AD, 12 Apostles), Apostolic Fathers (100–250 AD, including Clement of Rome, Ignatius of Antioch, Polycarp of Smyrna, and The Didache), and Church Fathers (300 AD, including Augustine, Basil, Gregory the Great, and John Chrysostom, who articulated doctrines using Greek philosophy).",
      tags: ["Apostolic Era", "Apostolic Fathers", "St. Clement of Rome", "St. Polycarp of Smyrna", "The Didache", "Church Fathers", "St. Augustine of Hippo", "St. Basil", "St. Gregory the Great", "St. John Chrysostom"]
    },
    {
      id: "II-10",
      section: "II",
      type: "tf",
      difficulty: "hard",
      question: "True or False (with correction): In Jerusalem ('Quo Vadis Domini?'), Stephen was the Church's first martyr, and Roman authorities systematically hunted down Christians across the empire from the very beginning.",
      isTrue: false,
      correctionOptions: [
        "Roman policy was NOT to systematically hunt Christians down; they were illegal and suspected, facing sporadic waves of persecution.",
        "Stephen was martyred in 70 AD during the Destruction of the Temple in Rome.",
        "Christians were never suspected of disloyalty in Rome because they worshipped the emperor."
      ],
      correctCorrection: 0,
      explanation: "The first half is true (Stephen was the Church's First Martyr, and the Temple was destroyed in 70 AD), but the second half is false: typical Roman policy (p. 5) was 'Not systematically hunted down'—Christianity was illegal and suspected, resulting in sporadic waves of persecution.",
      tags: ["Quo Vadis Domini", "Stephen", "First Martyr", "70 AD", "Destruction of the temple", "Typical Roman Policy"]
    },
    {
      id: "II-11",
      section: "II",
      type: "match",
      difficulty: "hard",
      question: "Match each Roman Emperor to his specific persecution policy or event:",
      pairs: [
        { left: "Nero (54–68)", right: "First emperor to persecute the Church; shifted blame for the Fire in Rome (64) to Christians" },
        { left: "Domitian (81–96)", right: "Demanded divine honors and emperor worship; persecuted Christians in Asia Minor" },
        { left: "Trajan (98–117)", right: "Letters with Pliny: do not seek Christians out, but if accused, offer incense or be punished" },
        { left: "Septimius Severus (c. 200)", right: "Decreed death penalty for converting to exclusivist religions (Judaism and Christianity)" },
        { left: "Decius (c. 250)", right: "Ordered everyone to sacrifice to Roman gods and receive a certificate" },
        { left: "Diocletian (284–305)", right: "Most severe persecution: expelled from army, buildings seized, scriptures destroyed, lost legal rights" }
      ],
      explanation: "Each emperor represents an escalation in Roman persecution (pp. 5–6): Nero (blame for 64 AD fire), Domitian (divine honors in Asia Minor), Trajan (Pliny correspondence—don't hunt, but test with incense), Septimius Severus (anti-conversion death penalty), Decius (empire-wide sacrifice certificate), and Diocletian (most severe, systematic destruction of property, scriptures, and rights).",
      tags: ["Nero", "Fire in Rome", "Domitian", "Trajan", "Pliny", "Septimius Severus", "Decius", "Diocletian"]
    },
    {
      id: "II-12",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "How did Christian Apologists like Justin Martyr (d. 165) and Tertullian (d. 222) differ in focus from Martyrs like Ignatius of Antioch (d. c. 110)?",
      options: [
        "Martyrs witnessed by dying for the faith (Ignatius wrote 7 letters begging Romans not to intervene), whereas Apologists were writers who defended Christianity against charges like atheism, cannibalism, and immorality.",
        "Apologists supported the Roman demand to offer incense to the Emperor, while Martyrs refused.",
        "Ignatius of Antioch wrote the Book of Revelation in c. 95, while Justin Martyr coined 'In Hoc Signo Vinces'.",
        "Apologists were exclusively Roman emperors who legalized Christianity."
      ],
      correctAnswer: 0,
      explanation: "Martyrs witnessed by dying (Ignatius of Antioch wrote 7 letters on his way to the arena begging Romans not to intervene), while Apologists like Justin Martyr defended Christianity intellectually against false charges (atheism, cannibalism, immorality). Tertullian famously wrote 'The blood of the martyrs is the seed of the Church,' and the Revelation of John (c. 95) urged faithful endurance (p. 6).",
      tags: ["Martyrs", "Ignatius of Antioch", "Apologists", "Justin Martyr", "Revelation of John", "Tertullian"]
    },
    {
      id: "II-13",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "What was the crucial difference between Emperor Constantine's Edict of Milan (313 AD) and Emperor Theodosius's decree (380 AD)?",
      options: [
        "Constantine's Edict of Milan (after the Battle at Milvian Bridge against Maxentius) ended persecution, whereas Theodosius made Christianity the official state religion of the Roman Empire.",
        "Constantine made Christianity the state religion in 313, whereas Theodosius banned paganism in 313.",
        "Constantine persecuted Christians in Asia Minor, whereas Theodosius moved the capital to Rome.",
        "The Edict of Milan applied only to Jerusalem, whereas Theodosius applied it to Antioch."
      ],
      correctAnswer: 0,
      explanation: "Constantine (inspired by 'In Hoc Signo Vinces' at the Milvian Bridge against Maxentius) issued the Edict of Milan in 313 AD (some class notes say 312) to END persecution. Later, Emperor Theodosius decreed Christianity as the STATE religion in 380 AD (p. 6). Confusing legal toleration (313) with state establishment (380) is a classic exam trap.",
      tags: ["Constantine", "Maxentius", "Milvian Bridge", "In Hoc Signo Vinces", "Edict of Milan", "Theodosius", "380 AD"]
    },
    {
      id: "II-14",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following was NOT an effect of the Imperial 'establishment' of Christianity?",
      options: [
        "The Bishop of Rome was stripped of all civil authority and forced into hiding.",
        "The Lateran Basilica became the seat of the Bishop of Rome, and clergy acquired civil authority.",
        "Sunday became a public holiday, Christian symbols appeared on coins, and worship became more formalized.",
        "The Emperor began to meddle in church affairs, and Constantinople (ancient Byzantium) became the new capital."
      ],
      correctAnswer: 0,
      explanation: "With Imperial establishment (pp. 6–7), the Church became powerful and wealthy, and clergy ACQUIRED civil authority rather than losing it. All other options (Lateran Basilica, Sunday holiday, coins, formalized worship, imperial meddling, Constantinople) are listed effects.",
      tags: ["Imperial establishment", "Lateran Basilica", "Sunday", "Constantinople", "Byzantium", "clergy civil authority"]
    },
    {
      id: "II-15",
      section: "II",
      type: "order",
      difficulty: "hard",
      question: "Put these events of the Early Church & Roman Era in chronological order:",
      items: [
        "First Pentecost at the Cenacle (May 15, 33 AD)",
        "Fire in Rome under Nero (64 AD)",
        "Destruction of the Temple in Jerusalem (70 AD)",
        "Edict of Milan under Constantine (313 AD)",
        "Edict of Thessalonica under Theodosius (380 AD)"
      ],
      correctAnswer: [
        "First Pentecost at the Cenacle (May 15, 33 AD)",
        "Fire in Rome under Nero (64 AD)",
        "Destruction of the Temple in Jerusalem (70 AD)",
        "Edict of Milan under Constantine (313 AD)",
        "Edict of Thessalonica under Theodosius (380 AD)"
      ],
      explanation: "Pentecost (33 AD) begins the Church -> Nero's persecution/Fire in Rome (64 AD) -> Destruction of the Jerusalem Temple (70 AD) -> Edict of Milan ending persecution (313 AD) -> Edict of Thessalonica making Christianity the state religion (380 AD).",
      tags: ["Pentecost", "Nero", "70 AD", "Edict of Milan", "Edict of Thessalonica", "Theodosius"]
    },
    {
      id: "II-16",
      section: "II",
      type: "mcq",
      difficulty: "hard",
      question: "Both Judaism and Christianity are monotheistic, yet preaching Jesus as God caused tension in Jerusalem. How does the reviewer explain this theological difference?",
      options: [
        "Christians consider Jesus to be God based on the Incarnation (God taking human form in Jesus) and the Trinity (one God in three co-equal persons: Father, Son, and Holy Spirit), so both faiths define God's oneness differently.",
        "Christians rejected monotheism entirely in favor of Roman polytheism.",
        "Judaism accepted the Trinity but rejected the Incarnation.",
        "The Council of Jerusalem declared that Jesus was only a Roman prophet."
      ],
      correctAnswer: 0,
      explanation: "Page 5 explains that while both Judaism and Christianity are monotheistic, they define God's oneness differently: Christians confess Jesus as God through the Incarnation (God taking human form in Jesus) and the Trinity (one God in three co-equal persons: Father, Son, and Holy Spirit).",
      tags: ["Monotheism", "Incarnation", "Trinity"]
    },
    {
      id: "II-17",
      section: "II",
      type: "multi",
      difficulty: "hard",
      question: "What were the three goals of Emperor Theodosius's Edict of Thessalonica (380 CE), which made Christianity the state religion of the Roman Empire? (Select all that apply)",
      options: [
        "To unify the empire under a single orthodox faith",
        "To settle theological disputes",
        "To strengthen imperial authority",
        "To abolish the office of Bishop in Rome and Constantinople"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "Page 7 states that the Edict of Thessalonica (380 CE) aimed to unify the empire under a single orthodox faith, settle theological disputes, and strengthen imperial authority. It elevated rather than abolished bishops (Lateran Basilica became the seat of the Bishop of Rome).",
      tags: ["Edict of Thessalonica", "380 CE", "Theodosius", "orthodox faith"]
    },

    // =========================================================================
    // SECTION III: EARLY CONTRIBUTIONS & MONASTICISM (Unnumbered in Reviewer)
    // =========================================================================
    {
      id: "III-01",
      section: "III",
      type: "multi",
      difficulty: "hard",
      question: "Why was Christianity accepted around 100 AD according to the reviewer? (Select all that apply)",
      options: [
        "Pax Romana (Roman peace) and extraordinary spiritual unrest",
        "Christianity provided the best answers to the tortured soul and offered worship of one God vs. crass idolatry",
        "Preaching about Jesus brought assurance of liberation from sin, eternal resurrection, and a motive for faith, self-control, love, and brotherliness",
        "The Church consolidated medical treatments in one place, creating the hospital system for the outcast and sick",
        "Emperor Constantine had already made it the state religion"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "Page 7 explains both the general trends (Pax Romana, spiritual unrest, answers for the soul, monotheism vs. idolatry), the message of Jesus (liberation from sin, resurrection, moral motive), and the Church's refuge for the outcast/sick (hospital system). Constantine (312) and Theodosius (380) came centuries later.",
      tags: ["ca. 100 AD", "Pax Romana", "idolatry", "liberation from sin", "hospital system", "outcast", "sick"]
    },
    {
      id: "III-02",
      section: "III",
      type: "short",
      difficulty: "medium",
      question: "By the end of the Second Century, the Church had a defined hierarchy of bishop, priest, and deacon. What is the Greek word for 'bishop' and its literal meaning?",
      correctAnswer: ["episkopos", "episkopoi", "overseer", "episkopos (episkopoi) meaning overseer"],
      acceptedKeywords: ["episkopos", "overseer"],
      explanation: "'Bishop' comes from the Greek 'episkopos' (plural: 'episkopoi'), meaning 'overseer' (p. 7).",
      tags: ["bishop", "priest", "deacon", "episkopos", "overseer"]
    },
    {
      id: "III-03",
      section: "III",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following was NOT one of the four reasons the reviewer gives for why the office of Bishop was created by the end of the Second Century?",
      options: [
        "To serve as feudal landlords and military commanders for the Roman Emperor",
        "To have one presbyter (senior) represent Christ at the Eucharist and to ordain",
        "To carry correspondence with other churches and serve as a representative at a general gathering of churches",
        "To serve as a single person as a focus of unity and an authoritative doctrinal spokesman in times of crisis of faith"
      ],
      correctAnswer: 0,
      explanation: "Feudalism and bishops acting as temporal landlords/vassals arose much later in the Medieval Ages (Section IV, p. 10). All other three options are the exact reasons listed on page 7 for the creation of the monarchical episcopate.",
      tags: ["presbyter", "Eucharist", "ordain", "focus of unity", "doctrinal spokesman"]
    },
    {
      id: "III-04",
      section: "III",
      type: "match",
      difficulty: "hard",
      question: "Match each Monasticism term or figure to its correct role/detail:",
      pairs: [
        { left: "St. Anthony of Egypt (285)", right: "Founded Christian Monasticism" },
        { left: "St. Benedict (with twin sister St. Scholastica)", right: "Most important figure in monasticism; built monastery of Monte Cassino" },
        { left: "Ora et Labora", right: "Benedict's rule ('Pray and Work') that became the standard for monastic life for centuries" },
        { left: "Fuga Mundi", right: "Latin for 'flight from the world', contrasted with a life of prayer and community" }
      ],
      explanation: "Monasticism exists to preserve both the spirit of Christianity and the ancient wisdom of civilization (pp. 7–8). St. Anthony of Egypt founded it in 285 AD; St. Benedict (twin of St. Scholastica) built Monte Cassino and wrote the rule 'Ora et Labora'.",
      tags: ["Monasticism", "Fuga Mundi", "St. Anthony of Egypt", "285", "St. Benedict", "St. Scholastica", "Monte Cassino", "Ora et Labora"]
    },
    {
      id: "III-05",
      section: "III",
      type: "mcq",
      difficulty: "hard",
      question: "How does the reviewer contrast 'a life of prayer and community' with 'Fuga Mundi' in Monasticism?",
      options: [
        "Prayer and community centers on encountering God through shared daily living and active service, whereas Fuga Mundi ('flight from the world') emphasizes withdrawing from worldly distractions and secular logic to seek God in solitude.",
        "Prayer and community rejects all liturgy, whereas Fuga Mundi requires becoming a feudal landlord.",
        "Fuga Mundi means preaching in urban universities, whereas prayer and community means military crusading.",
        "Both terms refer exclusively to the Second Vatican Council's theme of Aggiornamento."
      ],
      correctAnswer: 0,
      explanation: "Page 8 contrasts the two emphases: shared daily living and active service (prayer and community) versus withdrawing from worldly distractions and secular logic to seek God in solitude (Fuga Mundi, 'flight from the world').",
      tags: ["Fuga Mundi", "prayer and community", "Monasticism"]
    },

    // =========================================================================
    // SECTION IV: THE MEDIEVAL AGES
    // =========================================================================
    {
      id: "IV-01",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "Following the Barbarian Invasions and the Fall of the Roman Empire under its last emperor, Romulus Augustus, what happened to the Church and to the Eastern capital?",
      options: [
        "The Church became a refuge for the people, while Constantinople continued under Roman imperial rule and became known as the Byzantine Empire.",
        "The Pope moved permanently to Constantinople, and Rome became the capital of the Byzantine Empire.",
        "All monasteries were destroyed and replaced by universities in 476 AD.",
        "The Pentarchy was abolished and replaced by a single diocese in Alexandria."
      ],
      correctAnswer: 0,
      explanation: "During the 'Dark Ages' after the last emperor Romulus Augustus, the Church became a refuge for the people, while the Eastern capital Constantinople continued under Roman imperial rule as the Byzantine Empire (p. 8).",
      tags: ["Dark Ages", "Barbarian Invasions", "Germanic tribes", "Romulus Augustus", "Byzantine Empire", "Christendom"]
    },
    {
      id: "IV-02",
      section: "IV",
      type: "multi",
      difficulty: "medium",
      question: "Which five dioceses constituted 'The Pentarchy'?",
      options: [
        "Jerusalem",
        "Rome",
        "Antioch",
        "Constantinople",
        "Alexandria",
        "Wittenberg",
        "Avignon"
      ],
      correctAnswer: [0, 1, 2, 3, 4],
      explanation: "The Pentarchy consisted of the five great dioceses: Jerusalem, Rome, Antioch, Constantinople, and Alexandria (p. 8). Wittenberg (Reformation) and Avignon (14th-century papacy) were not part of the Pentarchy.",
      tags: ["The Pentarchy", "Jerusalem", "Rome", "Antioch", "Constantinople", "Alexandria"]
    },
    {
      id: "IV-03",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "How did Medieval Monks contribute to preserving civilization and stabilizing society during the 'Dark Ages'?",
      options: [
        "Monasteries formed a polis-like refuge for invasion victims, monks transcribed historical/medical/philosophical books (birth of medieval libraries), and they advanced agriculture, brewing, beekeeping, herbal medicine, and technical advice.",
        "Monks refused to own or work land and banned all non-religious philosophical books.",
        "Monks exclusively served as crusading knights in the Middle East.",
        "Monks invented the printing press in Monte Cassino."
      ],
      correctAnswer: 0,
      explanation: "Monks became scribes transcribing historical, medical, and philosophical books (birthing medieval libraries), while also serving as technical advisers and pioneers in agriculture, cattle breeding, beer brewing, bee raising, and herbal medicines (p. 8). Gutenberg invented the printing press much later (Section VI).",
      tags: ["Monastic Contributions", "polis-like", "scribes", "medieval libraries", "herbal medicines", "beer brewing"]
    },
    {
      id: "IV-04",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following is NOT associated with Pope Gregory the Great?",
      options: [
        "Issuing the papal bull Unam Sanctam against King Philip IV",
        "Being a Benedictine monk who laid the foundations for medieval Christendom",
        "Baptizing the Lombard King and Queen and converting barbaric tribes in the West",
        "Revising and codifying the Divine Liturgy and developing Gregorian Chant"
      ],
      correctAnswer: 0,
      explanation: "Unam Sanctam was issued by Pope Boniface VIII in the late 13th/early 14th century (Section V). Pope Gregory the Great (pp. 8–9) was a Benedictine monk who converted barbaric tribes (baptizing the Lombard King and Queen), laid foundations for medieval Christendom, and codified the Divine Liturgy / Gregorian Chant.",
      tags: ["Pope Gregory the Great", "Lombard King and Queen", "Divine Liturgy", "Gregorian Chant"]
    },
    {
      id: "IV-05",
      section: "IV",
      type: "tf",
      difficulty: "hard",
      question: "True or False (with correction): During the Spread of Islam (from Ishmael, with Mohammad writing the Quran as told by Angel Gabriel), Muslim forces conquered Damascus and Jerusalem, and were later subjugated in the West by Pepin the Short.",
      isTrue: false,
      correctionOptions: [
        "It was Charles Martel (not Pepin the Short) who subjugated the Muslims and helped the West.",
        "It was Charlemagne who received the Quran from Angel Gabriel.",
        "Muslim forces never conquered Damascus or Jerusalem."
      ],
      correctCorrection: 0,
      explanation: "Page 9 states that Charles Martel subjugated the Muslims and helped the West. Pepin the Short (reigned 751 AD) was anointed King by Pope Zachary and made the Donation of Pepin.",
      tags: ["Spread of Islam", "Ishmael", "Mohammad", "Quran", "Angel Gabriel", "Damascus", "Charles Martel"]
    },
    {
      id: "IV-06",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "What military and political context led to the 'Donation of Pepin' (751 AD), and what did it establish?",
      options: [
        "After campaigning against Lombard king Aistulf to protect Rome, Pepin the Short (anointed King by Pope Zachary) granted central Italian lands to the papacy, forming the legal foundation for the Papal States.",
        "Pepin defeated Saladin at Jerusalem and donated the Byzantine Empire to Pope Gregory VII.",
        "Pepin abolished the Papal States and placed the Pope under the French National Assembly.",
        "Pepin divided the New World between Spain and Portugal."
      ],
      correctAnswer: 0,
      explanation: "Page 9 explains that Pepin the Short (reigned 751 AD, anointed by Pope Zachary) campaigned against Lombard king Aistulf to protect Rome and granted central Italian lands to the papacy—the Donation of Pepin—forming the legal foundation for the Papal States.",
      tags: ["Pepin the Short", "751 AD", "Pope Zachary", "Lombard king Aistulf", "Donation of Pepin", "Papal States"]
    },
    {
      id: "IV-07",
      section: "IV",
      type: "match",
      difficulty: "hard",
      question: "Match each concept of Medieval Political Ideology and Charlemagne's reign to its meaning:",
      pairs: [
        { left: "The City of God", right: "Heaven, represented by the Pope and the bishops" },
        { left: "The City of Man", right: "Earth, represented by the Emperor, Kings and Queens, and Aristocracy (birth of divine right theory)" },
        { left: "December 25, 800 AD", right: "Charlemagne crowned First Holy Roman Emperor in St. Peter's Basilica" },
        { left: "Carolingian Renaissance", right: "Revival of education via Charlemagne's Cathedral Schools" },
        { left: "Carolingian Minuscule", right: "Script developed by monks that made reading and writing easy, leading to rebirth of literacy" }
      ],
      explanation: "Medieval political ideology divided authority into the City of God (Pope/bishops) and City of Man (Emperor/kings/aristocracy), birthing divine right theory. Charlemagne (unifier of Western Europe, crowned Dec 25, 800 AD) sparked the Carolingian Renaissance through Cathedral Schools and Carolingian Minuscule (p. 9).",
      tags: ["City of God", "City of Man", "divine right theory", "Charlemagne", "St. Peter's Basilica", "December 25, 800 AD", "Cathedral Schools", "Carolingian Renaissance", "Carolingian Minuscule"]
    },
    {
      id: "IV-08",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "What caused the disintegration of Charlemagne's empire, and how did Otto the Great respond in 962 AD?",
      options: [
        "Warring factions of Charlemagne's heirs caused the disintegration; Otto the Great (crowned by Pope John XIII in 962 AD) used the Church to consolidate the empire, claim power over Italy, and extend ties with the Byzantine Empire.",
        "The Great Schism of 1054 destroyed Charlemagne's empire; Otto the Great moved the papacy to Avignon.",
        "Martin Luther's 95 Theses fragmented the empire; Otto the Great called the Council of Trent.",
        "The Black Death ended the empire; Otto the Great established the Jesuits."
      ],
      correctAnswer: 0,
      explanation: "After Charlemagne's heirs fractured the empire through warring factions, Otto the Great was crowned Emperor by Pope John XIII in 962 AD and used the Church to consolidate power over Italy and extend Byzantine ties (p. 9).",
      tags: ["Charlemagne's heirs", "Otto the Great", "Pope John XIII", "962 AD"]
    },
    {
      id: "IV-09",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "Why did the Rise of Feudalism and Serfdom become an avenue for corruption and abuses in the Church?",
      options: [
        "Bishops became temporal rulers, landlords, and vassals overseeing lands ('More land = more power'), leading them to prioritize business over pastoral duties.",
        "Peasants were elected as bishops and refused to collect tithes.",
        "Knights banned bishops from owning any property or participating in the liturgy.",
        "Kings abolished all monasteries in 909 AD."
      ],
      correctAnswer: 0,
      explanation: "In the feudal hierarchy (King > Bishops > Barons & Lords > Knights > Peasants/Serfs), bishops received lands to oversee and became temporal rulers/vassals. As the reviewer notes: 'More land = more power' and 'Bishops went like business > duties' (p. 10).",
      tags: ["Feudalism", "Serfdom", "King", "Bishops", "Barons & Lords", "Knights", "Peasants/Serfs", "Vassals", "corruption"]
    },
    {
      id: "IV-10",
      section: "IV",
      type: "match",
      difficulty: "hard",
      question: "Match each Medieval Reform movement or order to its founder, date, and key contribution:",
      pairs: [
        { left: "Monastery of Cluny (909 AD)", right: "Revived the monastic spirit of St. Benedict, free from political influences and the bishop" },
        { left: "Cistercian movement & De Amore Dei", right: "St. Bernard of Clairvaux (1090–1153): 'The measure of loving God is to love Him without measure'" },
        { left: "Order of Friars Minor (Franciscans, 1209)", right: "Mendicant order founded by Francis of Assisi" },
        { left: "Order of Preachers (Dominicans, 1216)", right: "Mendicant order founded by Dominic de Guzman" }
      ],
      explanation: "The Monastic Reform began at Cluny (909 AD) to free monasteries from political/episcopal corruption. The Second Reform featured St. Bernard of Clairvaux (Cistercians, De Amore Dei) and the two Mendicant Orders: Franciscans (1209, Francis of Assisi) and Dominicans (1216, Dominic de Guzman) (p. 10).",
      tags: ["Monastery of Cluny", "909 AD", "St. Bernard of Clairvaux", "Cistercian", "De Amore Dei", "Mendicant Orders", "Franciscans", "Francis of Assisi", "1209", "Dominicans", "Dominic de Guzman", "1216"]
    },
    {
      id: "IV-11",
      section: "IV",
      type: "fill",
      difficulty: "hard",
      question: "Evolving from Charlemagne's cathedral schools to consolidate learning in one place, the university system (established by the papal letter ________) created the Universitas and paved the way for the scientific revolution.",
      correctAnswer: ["Studium Generale", "studium generale"],
      explanation: "The Pope issued the letter 'Studium Generale' establishing the 'Universitas' (with degrees: Bachelors - Masters - doctorate - post-doctorate). Most historians consider the university system the greatest contribution of the Church to society (p. 10).",
      tags: ["Universities", "Studium Generale", "Universitas", "Bachelors", "scientific revolution"]
    },
    {
      id: "IV-12",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following was NOT a factor or event in the Great Schism of 1054?",
      options: [
        "The Council of Constance electing Martin V in 1417",
        "Doctrinal disputes over the Filioque and the Primacy of the See of Peter",
        "Mutual excommunication between East (Constantinople) and West (Rome)",
        "Papal legates Peter of Amalfi, Frederick of Lorraine, and Humbert of Mourmoutiers serving excommunication to Patriarch Michael I Cerularius"
      ],
      correctAnswer: 0,
      explanation: "The Council of Constance (1417) ended the Great Western Schism, not the East-West Great Schism of 1054. The 1054 Schism involved the Filioque, Primacy of the See of Peter, and mutual excommunications between the Roman legates and Patriarch Michael I Cerularius (p. 11).",
      tags: ["Great Schism of 1054", "Filioque", "Primacy of the See of Peter", "Peter, Archbishop of Amalfi", "Frederick of Lorraine", "Humbert of Mourmoutiers", "Patriarch Michael I Cerularius", "Eastern Orthodox Church"]
    },
    {
      id: "IV-13",
      section: "IV",
      type: "multi",
      difficulty: "hard",
      question: "Which reforms were enacted during the Gregorian Reform of 1073 under Pope Gregory VII (Hildebrand)? (Select all that apply)",
      options: [
        "Dictatus Papae, claiming the pope's power is both spiritual and temporal and absolute as supreme head of Christendom",
        "Codification of the Canon Law",
        "Banning of Lay Investiture and Simony (buying church positions)",
        "Enforcement of Clerical Celibacy",
        "Creation of Papal Nunciatures and the Index of Forbidden Books"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "Pope Gregory VII (Hildebrand) led the Gregorian Reform of 1073 via Dictatus Papae, Canon Law codification, banning Lay Investiture and Simony, and enforcing Clerical Celibacy (p. 11). Nunciatures (Trent) and the Index (Pius IX / Counter-Reformation) came centuries later.",
      tags: ["Gregorian Reform of 1073", "Pope Gregory VII", "Hildebrand", "Dictatus Papae", "Canon Law", "Lay Investiture", "Simony", "Clerical Celibacy"]
    },
    {
      id: "IV-14",
      section: "IV",
      type: "order",
      difficulty: "hard",
      question: "Arrange these Medieval Ages events in chronological order:",
      items: [
        "Pepin the Short anointed King; Donation of Pepin (751 AD)",
        "Charlemagne crowned First Holy Roman Emperor (800 AD)",
        "Founding of the Monastery of Cluny (909 AD)",
        "Otto the Great crowned Emperor by Pope John XIII (962 AD)",
        "The Great Schism between East and West (1054)",
        "The Gregorian Reform under Pope Gregory VII (1073)"
      ],
      correctAnswer: [
        "Pepin the Short anointed King; Donation of Pepin (751 AD)",
        "Charlemagne crowned First Holy Roman Emperor (800 AD)",
        "Founding of the Monastery of Cluny (909 AD)",
        "Otto the Great crowned Emperor by Pope John XIII (962 AD)",
        "The Great Schism between East and West (1054)",
        "The Gregorian Reform under Pope Gregory VII (1073)"
      ],
      explanation: "751 (Pepin) -> 800 (Charlemagne) -> 909 (Cluny) -> 962 (Otto the Great) -> 1054 (Great Schism) -> 1073 (Gregorian Reform).",
      tags: ["751 AD", "800 AD", "909 AD", "962 AD", "1054", "1073"]
    },
    {
      id: "IV-15",
      section: "IV",
      type: "fill",
      difficulty: "hard",
      question: "In 732 AD, Charles Martel halted a major Muslim raiding force and helped the West at the ________ (also called the Battle of Poitiers).",
      correctAnswer: ["Battle of Tours", "battle of tours"],
      explanation: "Page 9 specifies that Charles Martel subjugated the Muslims and halted a major Muslim raiding force at the Battle of Tours (also called the Battle of Poitiers) in 732.",
      tags: ["Charles Martel", "Battle of Tours", "Battle of Poitiers", "732"]
    },
    {
      id: "IV-16",
      section: "IV",
      type: "match",
      difficulty: "hard",
      question: "Match each Medieval Reform / Mendicant order to its specific charism and focus expanded in the reviewer (p. 11):",
      pairs: [
        { left: "Cistercians (St. Bernard of Clairvaux)", right: "Small group of monks seeking a stricter, simpler return to the Rule of Saint Benedict" },
        { left: "Franciscans (Order of Friars Minor, 1209)", right: "Radical poverty, humility, care for creation, and service to the poor" },
        { left: "Dominicans (Order of Preachers, 1216)", right: "Preaching, theological study, teaching, and defending Church doctrine" }
      ],
      explanation: "Page 11 distinguishes the Second Reform movements: Cistercians sought a stricter/simpler Rule of St. Benedict; Franciscans lived radical poverty, humility, care for creation, and service to the poor; Dominicans focused on preaching, theological study, teaching, and defending doctrine.",
      tags: ["Cistercian", "Franciscans", "Dominicans"]
    },
    {
      id: "IV-17",
      section: "IV",
      type: "mcq",
      difficulty: "hard",
      question: "Why did the 'Filioque' become such a bitter doctrinal flashpoint in the Great Schism of 1054?",
      options: [
        "Western churches unilaterally added the Latin word 'filioque' ('and the Son') to the shared Nicene Creed to describe how the Holy Spirit works, without consulting the East—which the East viewed as rewriting a shared contract behind their back.",
        "The East added 'filioque' to deny the divinity of Christ.",
        "Filioque was a papal tax imposed on Eastern monasteries by Pope Gregory VII.",
        "Filioque was a decree banning clerical celibacy in Rome."
      ],
      correctAnswer: 0,
      explanation: "Page 11 explains that early Christians agreed on the Nicene Creed; centuries later, Western churches added 'filioque' ('and the Son') without asking the East, which the East saw as unilaterally altering a shared doctrinal agreement.",
      tags: ["Filioque", "Nicene Creed", "Great Schism of 1054"]
    },

    // =========================================================================
    // SECTION V: HIGH MIDDLE AGES
    // =========================================================================
    {
      id: "V-01",
      section: "V",
      type: "multi",
      difficulty: "hard",
      question: "What were the three trigger factors for the Crusades (1073–1300 / 1100–1400) against the Seljuk Turks? (Select all that apply)",
      options: [
        "High taxes for the pilgrims",
        "Kidnapping for ransom of the pilgrims",
        "Desecration of sacred sites",
        "The Sack of Constantinople by the Seljuk Turks",
        "The posting of Luther's 95 Theses"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "Pope Urban II in 1095 called the Crusades (from Latin 'crux': cross) to recover the Holy Land from the Seljuk Turks, triggered by high taxes on pilgrims, kidnapping for ransom, and desecration of sacred sites (p. 11). The Sack of Constantinople (1204) was committed by Fourth Crusaders, not Turks.",
      tags: ["Crusades", "Seljuk Turks", "Holy War", "Pope Urban II", "1095", "crux", "High Taxes", "Kidnapping", "Desecration"]
    },
    {
      id: "V-02",
      section: "V",
      type: "match",
      difficulty: "hard",
      question: "Match each Crusade to its defining outcome or leaders:",
      pairs: [
        { left: "First Crusade (1099)", right: "Captured back Antioch and took possession of Jerusalem" },
        { left: "Second Crusade (1147)", right: "Called by Pope Eugene III; ended in failure" },
        { left: "Third Crusade (1190)", right: "Triumvirate of Philip Augustus, Frederick Barbarossa, and Richard the Lion Heart against Saladin" },
        { left: "Fourth Crusade (1204)", right: "Scandalous sack of Constantinople by the Crusaders" }
      ],
      explanation: "Only the First Crusade (1099) succeeded in taking Jerusalem. The Second (1147, Pope Eugene III) failed; the Third (1190) featured Philip Augustus, Frederick Barbarossa, and Richard the Lion Heart vs. Saladin; the Fourth (1204) infamously sacked Constantinople (p. 12).",
      tags: ["First Crusade", "1099", "Second Crusade", "Pope Eugene III", "1147", "Third Crusade", "1190", "Philip Augustus", "Frederick Barbarossa", "Richard the Lion Heart", "Saladin", "Fourth Crusade", "sack of Constantinople", "1204"]
    },
    {
      id: "V-03",
      section: "V",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following is NOT one of the four provisions of the Principle of Just War listed in the reviewer?",
      options: [
        "The war must be declared exclusively to expand the territory and wealth of the monarch.",
        "Damage inflicted by the aggressor must be lasting, grave, and certain.",
        "All other means must have been tried, and there must be serious prospects of success.",
        "The use of arms must not produce evils and disorders graver than the evil to be eliminated."
      ],
      correctAnswer: 0,
      explanation: "Territorial expansion and wealth violate Just War principles. All four provisions on page 12 require grave/certain damage, last resort (all other means tried), serious prospects of success, and proportionality (arms not causing graver evil).",
      tags: ["Principle of Just War", "aggressor", "prospects of success"]
    },
    {
      id: "V-04",
      section: "V",
      type: "mcq",
      difficulty: "hard",
      question: "Who started the Inquisition ('The Holy Office'), which religious order was assigned to it, and how was it misused by some countries?",
      options: [
        "Started by Pope Innocent III and assigned to the Dominicans to preserve pristine doctrine against heretics and alleged witches; some countries weaponized it against enemies of the state.",
        "Started by Pope Urban II and assigned to the Franciscans to lead the Third Crusade.",
        "Started by King John and assigned to the Jesuits to enforce the Magna Carta.",
        "Started by Pope Gregory VII to collect taxes from the Knights Templar."
      ],
      correctAnswer: 0,
      explanation: "Pope Innocent III started the Inquisition (The Holy Office), assigned to the Dominicans, with burning at the stake as capital punishment if found guilty—which some states weaponized against political enemies (p. 12).",
      tags: ["Inquisition", "Pope Innocent III", "The Holy Office", "heretics", "Dominicans"]
    },
    {
      id: "V-05",
      section: "V",
      type: "tf",
      difficulty: "hard",
      question: "True or False (with correction): The Magna Carta ('The Great Charter of 1215') was drafted by King John for Pope Innocent III, declaring that the English Church would be controlled by the English Parliament.",
      isTrue: false,
      correctionOptions: [
        "It was drafted by Archbishop of Canterbury Stephen Langton for King John (amid his struggle with Pope Innocent III), declaring 'The English Church will be free from any political affairs. Reserved only to the Holy See.'",
        "It was drafted by St. Thomas More for Henry VIII in 1517.",
        "It declared that the King is above the law and justice may be sold."
      ],
      correctCorrection: 0,
      explanation: "Archbishop Stephen Langton drafted the Magna Carta (1215) for King John amid the struggle between King John and Pope Innocent III. Its principles include 'No one is above the law', 'Everyone is entitled to a fair trial', 'Justice should not be sold', and freedom of the English Church from political affairs (p. 12).",
      tags: ["Magna Carta", "1215", "Stephen Langton", "King John", "Pope Innocent III"]
    },
    {
      id: "V-06",
      section: "V",
      type: "mcq",
      difficulty: "hard",
      question: "Which sequence accurately traces the cause-and-effect chain from the Avignon Papacy to the end of the Great Western Schism?",
      options: [
        "Celestine V resigns -> Philip IV of France clashes with Boniface VIII (Unam Sanctam) -> Clement V stays in France (1305) -> Gregory XI returns to Rome (1378) -> Urban VI vs. Clement VII split -> Council of Pisa (3 popes) -> Council of Constance elects Martin V (1417).",
        "Boniface VIII moves to Avignon -> Celestine V imprisons Philip IV -> Council of Trent elects Martin V (1417).",
        "Clement V returns to Rome (1305) -> Gregory XI stays in France -> Council of Pisa ends the schism permanently.",
        "Urban VI resigns -> Knights Templar elect Benedict XIII -> Emperor Sigismund crowns Charlemagne."
      ],
      correctAnswer: 0,
      explanation: "Page 13 lays out this exact chain: Celestine V's resignation -> Philip IV (1285) vs. Boniface VIII (Clericos Laikos, Ausculta Fili, Unam Sanctam; imprisoned) -> Clement V stays in France (1305) -> Gregory XI returns to Rome (1378) -> Great Western Schism (Urban VI in Rome vs. Clement VII in Avignon) -> Conciliarism & Council of Pisa (Alexander V, John XXIII, Benedict XIII) -> Council of Constance (suggested by Emperor Sigismund) elects Martin V in 1417.",
      tags: ["Avignon Papacy", "Celestine V", "Philip the Fair", "Boniface VIII", "Clericos Laikos", "Ausculta Fili", "Unam Sanctam", "Clement V", "Knights Templar", "Freemasonry", "Gregory XI", "Great Western Schism", "Urban VI", "Clement VII", "Conciliarism", "Council of Pisa", "Alexander V", "John XXIII", "Benedict XIII", "Council of Constance", "Emperor Sigismund", "Martin V", "1417"]
    },
    {
      id: "V-07",
      section: "V",
      type: "match",
      difficulty: "hard",
      question: "Match each High Middle Ages / Renaissance scholar or thinker to their specific contribution in the reviewer:",
      pairs: [
        { left: "Roger Bacon, OFM (Doctor Mirabilis)", right: "Pioneer in calculus, optics, and experimentation; first recorded the gunpowder formula" },
        { left: "William of Ockham, OFM", right: "Ontological parsimony, accountable monarchies, and coined the Theory of Property" },
        { left: "Nicolaus Copernicus (1473–1543)", right: "Sparked Scientific Revolution with 'On the Revolution of Celestial Spheres'" },
        { left: "Galileo Galilei (1564–1642)", right: "Published 'Dialogue Concerning the Two Chief World Systems'" },
        { left: "The School of Salamanca", right: "Theological foundations of Capitalism, Just Price, Interest Rates, banned usury" },
        { left: "Thomas Aquinas", right: "Wrote 'Summa Theologiae', culminating the Golden Age of Theology and Christian Philosophy" }
      ],
      explanation: "Pages 13–14 detail the Church's contributions to Mathematics (Bacon, Ockham), Astronomy (Copernicus, Galileo), Economics (School of Salamanca), and Theology/Philosophy (Aquinas's Summa Theologiae, alongside Albert the Great, Anselm of Canterbury, Bonaventure, Duns Scotus, Boethius, Peter Abelard, Hugh of St. Victor, Henry of Ghent, and Peter Lombard).",
      tags: ["Roger Bacon", "Doctor Mirabilis", "William of Ockham", "Theory of Property", "Nicolaus Copernicus", "Galileo Galilei", "School of Salamanca", "Just Price", "usury", "Thomas Aquinas", "Summa Theologiae"]
    },
    {
      id: "V-08",
      section: "V",
      type: "multi",
      difficulty: "medium",
      question: "Which figures are grouped in the reviewer under 'The Church and Humanities' and 'The Church and Music'? (Select all that apply)",
      options: [
        "Leonardo Da Vinci ('Universal man'), Raphael Santi, Michelangelo Buonarroti, and Gian Lorenzo Bernini",
        "Ludwig Van Beethoven, Wolfgang Amadeus Mozart, Antonio Salieri, and Johann Sebastian Bach",
        "Albert the Great, Anselm of Canterbury, Bonaventure, Duns Scotus, and Peter Lombard",
        "Philip Augustus, Frederick Barbarossa, and Richard the Lion Heart"
      ],
      correctAnswer: [0, 1],
      explanation: "Da Vinci, Raphael, Michelangelo, and Bernini are listed under Humanities (p. 13); Beethoven, Mozart, Salieri, and Bach under Music (p. 14). Option C lists Theology/Philosophy names, and D lists Third Crusade leaders.",
      tags: ["Leonardo Da Vinci", "Raphael Santi", "Michelangelo Buonarroti", "Gian Lorenzo Bernini", "Beethoven", "Mozart", "Salieri", "Bach", "Albert the Great", "Anselm of Canterbury", "Bonaventure", "Dons Scotus", "Boethius", "Peter Abelard", "Hugh of St. Victor", "Henry of Ghent", "Peter Lombard"]
    },
    {
      id: "V-09",
      section: "V",
      type: "mcq",
      difficulty: "hard",
      question: "How did the School of Salamanca (under 'The Church and Economics') balance market theory with Christian moral limits?",
      options: [
        "It laid theological foundations for Capitalism—introducing Just Price, Interest Rates, trade commerce, scarcity, and supply-and-demand—while banning usury.",
        "It banned all private property and outlawed international trade.",
        "It promoted usury and rejected the concept of a Just Price.",
        "It was founded by Martin Luther in Wittenberg to fund St. Peter's Basilica."
      ],
      correctAnswer: 0,
      explanation: "Pages 14–15 credit the School of Salamanca with laying the theological foundations of Capitalism (Just Price, Interest Rates, trade commerce, scarcity, supply-and-demand) while explicitly banning usury (exploitative lending).",
      tags: ["School of Salamanca", "Capitalism", "Just Price", "Interest Rates", "usury", "supply-and-demand"]
    },

    // =========================================================================
    // SECTION VI: THE REFORMATION, COUNTER-REFORMATION, & 16TH CENTURY
    // =========================================================================
    {
      id: "VI-01",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "What was the immediate trigger factor for Martin Luther posting the 95 Theses at All Saints' Church in Wittenberg in 1517?",
      options: [
        "The reconstruction of St. Peter's Basilica and the clerical abuse/sale of indulgences (mitigation of temporal punishment).",
        "Pope Clement VII's refusal to annul Henry VIII's marriage to Catherine of Aragon.",
        "The implementation of the Gregorian Calendar in 1582.",
        "The Treaty of Tordesillas dividing the New World in 1494."
      ],
      correctAnswer: 0,
      explanation: "Luther's 95 Theses (1517) were triggered by the reconstruction of St. Peter's Basilica and clerics abusing and selling indulgences (p. 14). At the Diet of Worms, he refused to recant ('We are justified by faith alone', Eph 2:8-10), was excommunicated by Pope Leo X, and translated the Bible from Greek to German.",
      tags: ["Martin Luther", "95 Theses", "Wittenberg", "1517", "St. Peter's Basilica", "indulgences", "Diet of Worms", "Ephesians 2:8-10", "Pope Leo X"]
    },
    {
      id: "VI-02",
      section: "VI",
      type: "fill",
      difficulty: "medium",
      question: "The three core arguments of the Protestants summarized in the reviewer are Sola Scriptura (scripture alone), ________ (grace alone), and Sola Fide (faith alone).",
      correctAnswer: ["Sola Gratia", "sola gratia"],
      explanation: "The three Protestant 'Solas' listed on page 15 are Sola Scriptura (scripture alone), Sola Gratia (grace alone), and Sola Fide (faith alone). Note also that Luther's followers exaggerated his claims—Swiss groups led by Ulrich Zwingli and John Calvin started the 'Reformed' and 'Presbyterian' churches.",
      tags: ["Sola Scriptura", "Sola Gratia", "Sola Fide", "Ulrich Zwingli", "John Calvin", "Reformed", "Presbyterian"]
    },
    {
      id: "VI-03",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "How did the English Reformation under Henry VIII differ from Luther's Reformation in Germany?",
      options: [
        "It began over a dynastic/marital dispute—Henry VIII sought an annulment from Catherine of Aragon to marry Anne Boleyn; when Pope Clement VII refused and Pope Paul III excommunicated him, Henry declared the Act of Supremacy.",
        "Henry VIII wanted to abolish the monarchy and establish a Presbyterian republic in England.",
        "St. Thomas More supported Henry VIII's Oath of Supremacy and wrote 'Utopia' to defend it.",
        "Spain and Portugal immediately followed England and became Protestant."
      ],
      correctAnswer: 0,
      explanation: "Henry VIII (with Chancellor Cardinal Thomas Wolsey) wanted a male heir, sought annulment from Catherine of Aragon, was refused by Clement VII and excommunicated by Paul III, and declared the Act of Supremacy (p. 15). St. Thomas More refused the Oath of Supremacy; Spain and Portugal remained Catholic.",
      tags: ["Henry VIII", "Catherine of Aragon", "Anne Boleyn", "Cardinal Thomas Wolsey", "Pope Clement VII", "Pope Paul III", "Act of Supremacy", "St. Thomas More", "Utopia", "Oath of Supremacy", "Dissolution of Monasteries"]
    },
    {
      id: "VI-04",
      section: "VI",
      type: "match",
      difficulty: "hard",
      question: "Match each Tudor ruler or religious outcome in 16th-century England to its description in the reviewer:",
      pairs: [
        { left: "Henry VIII", right: "Dissolution of Monasteries; declared himself supreme governor via Act of Supremacy" },
        { left: "Queen Mary (Mary I)", right: "Sister of Edward VI and daughter of Henry VIII; reverted England under Papal Authority and killed Protestants" },
        { left: "Queen Elizabeth I", right: "Golden Age of England (Shakespeare, scientific boom); permanently declared England Protestant" }
      ],
      explanation: "Page 15 contrasts Henry VIII (Act of Supremacy, Dissolution of Monasteries), Queen Mary (reverted England under Papal Authority, killed Protestants), and Queen Elizabeth I (Golden Age, Shakespeare, permanently declared England a Protestant country).",
      tags: ["Queen Mary", "Queen Elizabeth I", "Shakespeare", "Protestant"]
    },
    {
      id: "VI-05",
      section: "VI",
      type: "multi",
      difficulty: "hard",
      question: "Which of the following teachings were affirmed by the Council of Trent as the Church's answer to the Reformation? (Select all that apply)",
      options: [
        "Salvation comes from grace but requires good works as well",
        "Church tradition is a source of authority along with the Bible",
        "There are seven sacraments, Christ is truly present in the Eucharist, and the Pope is 'Sovereign Pontiff'",
        "Saints can act as intermediaries, and Mary is the Mother of God and the Church",
        "Scripture alone is the sole source of authority"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "The Council of Trent explicitly rejected 'Scripture alone' (affirming both Bible and Tradition) and 'faith alone' (affirming grace + good works), while upholding the seven sacraments, Real Presence in the Eucharist, papal supremacy, intercession of saints, and Mary as Mother of God and the Church (p. 16).",
      tags: ["Council of Trent", "Counter-Reformation", "good works", "Church tradition", "Sovereign Pontiff", "seven sacraments", "Eucharist"]
    },
    {
      id: "VI-06",
      section: "VI",
      type: "match",
      difficulty: "hard",
      question: "Match each Counter-Reformation institution or papal act to its correct detail:",
      pairs: [
        { left: "Establishment of seminaries", right: "Influenced by Trent; associated with Charles Cardinal Borromeo" },
        { left: "Holy Office (Congregation for the Doctrine of Faith)", right: "Dicastery founded under the influence of Trent" },
        { left: "Nunciatures", right: "Papal embassies led by an apostolic nuncio" },
        { left: "Gregorian Calendar (Oct 1582)", right: "Pope Gregory XIII's Inter Gravissimas; 365.2426 days based on vernal equinox to fix Easter" },
        { left: "Bulla Cum Sicuti (April 18, 1591)", right: "Pope Gregory XIV ordered reparations and freed native slaves in the Philippines under pain of excommunication" },
        { left: "Treaty of Tordesillas (1494) / Inter Caetera", right: "Pope Alexander VI divided the New World: West to Spain, East to Portugal" }
      ],
      explanation: "Page 16 covers Trent's institutional reforms (seminaries/Borromeo, Holy Office/Dicastery, nunciatures), Gregory XIII's Gregorian Calendar (1582, Inter Gravissimas), Gregory XIV's anti-slavery bull in the Philippines (1591, Bulla Cum Sicuti), and Alexander VI's division of the New World (1494, Inter Caetera).",
      tags: ["Charles Cardinal Borromeo", "seminaries", "Holy Office", "nunciatures", "Gregorian calendar", "Pope Gregory XIII", "Inter Gravissimas", "Julian Calendar", "1582", "Pope Gregory XIV", "Bulla Cum Sicuti", "1591", "Treaty of Tordesillas", "1494", "Pope Alexander VI", "Inter Caetera"]
    },
    {
      id: "VI-07",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "How did the Age of Enlightenment challenge the Church, and which thinkers does the reviewer associate with this era?",
      options: [
        "Enlightenment held that reason is supreme above all and the basis of legitimate authority ('set aside what you haven't experienced'); associated with Rene Descartes ('Cogito Ergo Sum'), Immanuel Kant, Galileo Galilei, and Isaac Newton.",
        "Enlightenment taught that Papal Infallibility was the sole basis of science; associated with Thomas Aquinas and St. Bernard.",
        "Enlightenment rejected all mathematics and astronomy in favor of feudalism.",
        "Enlightenment was launched by Pope Pius IX in 1854."
      ],
      correctAnswer: 0,
      explanation: "Called the 'Footnote of the renaissance', the Enlightenment elevated reason as supreme above all, leading people to 'set aside what you haven't experienced'. Thinkers listed: Descartes ('Cogito Ergo Sum'), Kant, Galileo, and Newton (p. 17).",
      tags: ["Age of Enlightenment", "Rene Descartes", "Cogito Ergo Sum", "Immanuel Kant", "Isaac Newton"]
    },
    {
      id: "VI-08",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "Compare the 'Patronato Real' and 'The Reduccion' in the 16th century. Which statement accurately distinguishes them?",
      options: [
        "Patronato Real was an agreement between the Spanish crown and the Holy See ('God, Gold, Glory') letting Spain manage Church appointments and evangelize the East, whereas The Reduccion was the Jesuit effort (by St. Ignatius of Loyola's order) in South American Indian settlements (Brazil, Uruguay, Paraguay, Argentina).",
        "Patronato Real was led by the Jesuits in Germany, whereas The Reduccion was an agreement with Portugal to abolish the Inquisition.",
        "Patronato Real banned all Spanish trade in Asia, whereas The Reduccion was located in the Philippines.",
        "Both were Protestant movements started by John Calvin."
      ],
      correctAnswer: 0,
      explanation: "Patronato Real (Spain + Holy See: God, Gold, Glory) empowered Spanish patrons to manage Church appointments, trade, and evangelization in the East (seeking the spice islands). The Reduccion was the Jesuits' South American settlement mission (Brazil, Uruguay, Paraguay, Argentina), economically successful until Spain ceded territories to Portugal (p. 17).",
      tags: ["Patronato Real", "God, Gold, Glory", "Reduccion", "St. Ignatius of Loyola", "Jesuits", "Society of Jesus"]
    },
    {
      id: "VI-09",
      section: "VI",
      type: "order",
      difficulty: "hard",
      question: "Put these 16th/early-17th century events from page 17 in chronological order:",
      items: [
        "Conquest of Mexico by Hernan Cortes (1519)",
        "Arrival of the Spaniards in the Philippines (1521)",
        "The Sack of Rome (May 6, 1527)",
        "Apparition of Our Lady of Guadalupe to Juan Diego (1531)",
        "The Society of Jesus (Jesuits) established by St. Ignatius of Loyola (1540)",
        "New St. Peter's Basilica (1626)"
      ],
      correctAnswer: [
        "Conquest of Mexico by Hernan Cortes (1519)",
        "Arrival of the Spaniards in the Philippines (1521)",
        "The Sack of Rome (May 6, 1527)",
        "Apparition of Our Lady of Guadalupe to Juan Diego (1531)",
        "The Society of Jesus (Jesuits) established by St. Ignatius of Loyola (1540)",
        "New St. Peter's Basilica (1626)"
      ],
      explanation: "1519 (Cortes/Mexico) -> 1521 (Spaniards in Philippines) -> May 6, 1527 (Sack of Rome) -> 1531 (Our Lady of Guadalupe/Juan Diego) -> 1540 (Society of Jesus established by St. Ignatius of Loyola) -> 1626 (New St. Peter's Basilica).",
      tags: ["1519", "Hernan Cortes", "1521", "1527", "Sack of Rome", "1531", "Our Lady of Guadalupe", "Juan Diego", "1540", "1626", "New St. Peter's Basilica"]
    },
    {
      id: "VI-10",
      section: "VI",
      type: "match",
      difficulty: "hard",
      question: "Match each 16th-century scientific or educational contribution on page 18 to its founder or description:",
      pairs: [
        { left: "Johannes Gutenberg", right: "Invention of the Printing Press" },
        { left: "Fr. Nicolaus Steno", right: "Father of Stratigraphy" },
        { left: "Seismology", right: "Became known as the 'Jesuit science' (5% of greatest mathematicians were Jesuits)" },
        { left: "El Colegio de San Jose", right: "First residential college in the Philippines" },
        { left: "El Seminario del Santissimo Rosaria", right: "Established in the Philippines; later became UST" }
      ],
      explanation: "Page 18 highlights Gutenberg's printing press, astrolabes and planetariums, Fr. Nicolaus Steno (Father of Stratigraphy), Jesuit mathematicians & seismology ('Jesuit science'), and two landmark Philippine institutions: El Colegio de San Jose and El Seminario del Santissimo Rosaria (UST).",
      tags: ["Johannes Gutenberg", "Printing Press", "Astrolabs", "Fr. Nicolaus Steno", "Stratigraphy", "seismology", "El Colegio de San Jose", "El Seminario del Santissimo Rosaria", "UST"]
    },
    {
      id: "VI-11",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "Under the Treaty of Tordesillas (1494) and Pope Alexander VI's Bull Inter Caetera, how was the New World divided, and how did Spain later exercise its role in Asia?",
      options: [
        "West went to Spain and East to Portugal; Spain used the Patronato Real ('God, Gold, Glory') to manage Church appointments, trade, and evangelization in the East (seeking the spice islands).",
        "West went to Portugal and East to Spain; Portugal abolished all missions in South America.",
        "Both Spain and Portugal were barred from missionary work by the Council of Trent.",
        "Spain ceded all of Mexico to England in exchange for the Philippines."
      ],
      correctAnswer: 0,
      explanation: "Page 17–18 notes that Inter Caetera / Treaty of Tordesillas (1494) assigned West to Spain and East to Portugal, while Spain's Patronato Real ('God, Gold, Glory') empowered Spanish patrons to manage Church appointments, trade, and evangelization in the East.",
      tags: ["Treaty of Tordesillas", "Inter Caetera", "Pope Alexander VI", "Patronato Real"]
    },

    // =========================================================================
    // SECTION VII: THE MODERN ERA (17TH TO 21ST CENTURY)
    // =========================================================================
    {
      id: "VII-01",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "Which of the following was NOT a context factor or result of the French Revolution (Bastille Day: July 14, 1789)?",
      options: [
        "The Civil Constitution of the Clergy restored the Papal States to Pope Pius VI.",
        "High taxes from helping America (Aid to the American Revolutionary War), a growing gap between peasants and nobility, and the Palace of Versailles.",
        "The National Constituent Assembly placed the Church under the Assembly via the Civil Constitution of the Clergy; refusal led to martyrdom/exile of thousands of priests.",
        "The Reign of Terror by the Jacobins under Maximilien Robespierre, the rise of Napoleon Bonaparte vs. Pius VI and Pius VII, and the birth of Republics and Democracies."
      ],
      correctAnswer: 0,
      explanation: "Option A is false: the Civil Constitution of the Clergy subordinated the Church to the Assembly, causing martyrdom and exile of priests. It was the later Restoration of Louis XVIII after Waterloo that restored the Papal States to the Pope (p. 19). Note also key players listed: Cardinal Richelieu, Louis XVI, Marie Antoinette, Robespierre, Napoleon, Pius VI, Pius VII (p. 18).",
      tags: ["French Revolution", "Liberte, Egalite, Fraternite", "July 14, 1789", "Bastille Day", "Richelieu", "Louis XVI", "Marie Antoinette", "Robespierre", "Napoleon Bonaparte", "Pius VI", "Pius VII", "National Constituent Assembly", "Civil Constitution of the Clergy", "Reign of Terror", "Jacobins"]
    },
    {
      id: "VII-02",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "In the Catholic Revival (1800–1900), what followed Napoleon's downfall at the Battle of Waterloo?",
      options: [
        "Restoration of Louis XVIII of France (who restored the Papal States to the Pope) and establishment of the Brothers of Christian Schools (La Salle Brothers).",
        "The outbreak of World War I in 1914.",
        "The convocation of the Second Vatican Council by Pope John XXIII.",
        "The signing of the Lateran Treaty in 1929."
      ],
      correctAnswer: 0,
      explanation: "After Napoleon's defeat at Waterloo, Louis XVIII was restored in France, returning the Papal States to the Pope, alongside the establishment of the Brothers of Christian Schools (La Salle Brothers) (p. 19).",
      tags: ["Catholic Revival", "Waterloo", "Louis XVIII", "La Salle Brothers"]
    },
    {
      id: "VII-03",
      section: "VII",
      type: "multi",
      difficulty: "hard",
      question: "Which of the following are true of Pope Pius IX (1848–1878)? (Select all that apply)",
      options: [
        "He had the longest recorded reign of a pope in Church History.",
        "He defined the dogma of the Immaculate Conception via the Papal Bull 'Ineffabilis Deus' (December 8, 1854), followed by the 1858 Apparition of Our Lady of Lourdes.",
        "He issued the 'Syllabus of Errors' (condemning socialism, rationalism, naturalism) and maintained the 'Index' of forbidden publications.",
        "He convoked the First Vatican Council, which defined Papal Infallibility and reasserted the Church as Holy, Roman, Catholic and Apostolic.",
        "He issued Rerum Novarum in 1891."
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "All four first statements describe Pius IX (p. 19). Rerum Novarum (1891) was issued by Pope Leo XIII during the Industrial Revolution.",
      tags: ["Pius IX", "1848-1878", "Immaculate Conception", "Ineffabilis Deus", "December 8, 1854", "Lady of Lourdes", "1859", "Syllabus of Errors", "Index", "First Vatican Council", "Papal Infallibility"]
    },
    {
      id: "VII-04",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "Why is Pope Leo XIII's 'Rerum Novarum' (1891) called the 'Magna Carta of Social Doctrine'?",
      options: [
        "In response to the Industrial Revolution, it defended the dignity and rights of industrial workers, defined the dignity of work, and fought against Communism, Capitalism, and Socialism.",
        "It defined the Dogma of the Assumption during World War II.",
        "It lifted the excommunications of 1054 in Jerusalem.",
        "It condemned Modernism through Lamentabili and Pascendi."
      ],
      correctAnswer: 0,
      explanation: "Rerum Novarum (1891) by Leo XIII addressed the Industrial Revolution by defending industrial workers' dignity/rights and critiquing Communism, Capitalism, and Socialism (p. 19). Option B is Pius XII, C is Paul VI (1964), and D is Pius X.",
      tags: ["Industrial Revolution", "Leo XIII", "Rerum Novarum", "1891", "Magna Carta of Social Doctrine"]
    },
    {
      id: "VII-05",
      section: "VII",
      type: "match",
      difficulty: "hard",
      question: "Match each Catholic scientist-cleric from pages 19–20 to his groundbreaking contribution:",
      pairs: [
        { left: "Fr. Francesco Grimaldi, SJ", right: "Father of Diffraction" },
        { left: "Fr. Roger Boscovich, SJ", right: "Father of Atomic Theory" },
        { left: "Fr. Athanasius Kircher, SJ", right: "Founder of Egyptology" },
        { left: "Fr. Gregor Mendel (Augustinian)", right: "Father of Genetics" },
        { left: "Fr. Francisco Manuel Blanco (Augustinian)", right: "Codified 'Flora de Filipinas'" },
        { left: "Fr. Georges Lemaitre (diocesan)", right: "Father of the Big Bang Theory" }
      ],
      explanation: "Pages 19–20 showcase Catholic clergy in science: Grimaldi (Diffraction), Boscovich (Atomic Theory), Kircher (Egyptology), Mendel (Genetics), Blanco (Flora de Filipinas), Piazzi (first asteroid), Bishop Louis Rendu (Rendu Glacier), Teilhard de Chardin (Evolution), Benito Viñes (Hurricane Priest), Roberto Busa (hypertext for IBM), August Musger (slow motion for cinema), and Georges Lemaitre (Big Bang Theory).",
      tags: ["Fr. Francesco Grimaldi", "Fr. Roger Boscovich", "Fr. Athanasius Kircher", "Fr. Gregor Mendel", "Fr. Francisco Manuel Blanco", "Flora de Filipinas", "Fr. Giuseppe Piazzi", "Bishop Louis Rendu", "Fr. Tielhard de Chardin", "Fr. Benito Viñes", "Fr. Roberto Busa", "Fr. August Musger", "Fr. Georges Lamaitre"]
    },
    {
      id: "VII-06",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "Which 20th-century scientist-priest pioneered hypertext used by IBM, and who invented slow motion for cinema?",
      options: [
        "Fr. Roberto Busa, SJ pioneered hypertext; Fr. August Musger invented slow motion for cinema.",
        "Fr. Giuseppe Piazzi pioneered hypertext; Fr. Benito Viñes invented slow motion.",
        "Fr. Nicolaus Steno pioneered hypertext; Bishop Louis Rendu invented slow motion.",
        "Fr. Teilhard de Chardin pioneered hypertext; Fr. Gregor Mendel invented slow motion."
      ],
      correctAnswer: 0,
      explanation: "Fr. Roberto Busa, SJ pioneered hypertext used by IBM (p. 19), and Fr. August Musger invented slow motion for cinema (p. 20). Giuseppe Piazzi discovered the first asteroid, and Benito Viñes was 'The Hurricane Priest'.",
      tags: ["Fr. Roberto Busa", "Fr. August Musger", "Fr. Giuseppe Piazzi", "Fr. Benito Viñes"]
    },
    {
      id: "VII-07",
      section: "VII",
      type: "match",
      difficulty: "hard",
      question: "Match each 20th-century Pope (Pius X through Pius XII) to his defining action or context:",
      pairs: [
        { left: "Pope Pius X", right: "Issued Lamentabili & Pascendi (Oath of Modernism); re-codified Canon Law" },
        { left: "Pope Benedict XV", right: "WWI Pope: declared Holy See Neutral, called WWI 'suicide of civilized Europe', focused on humanitarian aid" },
        { left: "Pope Pius XI", right: "Lateran Treaty (Feb 11, 1929): Vatican became independent of Italy and smallest country in the world" },
        { left: "Pope Pius XII", right: "WWII Pope (criticized as 'silent'); Dogma of the Assumption; Divino Afflante Spiritu (1943, scientific study of Bible)" }
      ],
      explanation: "Page 20 covers Pius X (anti-Modernism, Canon Law), Benedict XV (WWI neutrality/humanitarianism after July 28, 1914 assassination of Archduke Francis Ferdinand; 1917 Fatima Apparition), Pius XI (1929 Lateran Treaty), and Pius XII (WWII, Assumption, 1943 Divino Afflante Spiritu).",
      tags: ["Pius X", "Lamentabili", "Pascendi", "Benedict XV", "World War I", "July 28, 1914", "Archduke Francis Ferdinand", "Fatima Apparition", "May 13, 1917", "Pius XI", "Lateran treaty", "February 11, 1929", "Pius XII", "Dogma of the Assumption", "Divino Afflante Spiritu", "1943"]
    },
    {
      id: "VII-08",
      section: "VII",
      type: "tf",
      difficulty: "hard",
      question: "True or False (with correction): The Second Vatican Council (Vatican II) was convoked by Pope Paul VI on October 11, 1962, with the theme 'Aggiornamento', and promulgated 16 documents.",
      isTrue: false,
      correctionOptions: [
        "It was convoked by Pope John XXIII on October 11, 1962; after John died during the inter-sessions, it was reconvened by Pope Paul VI.",
        "It was convoked by Pope Pius XII in 1943 and promulgated 95 Theses.",
        "Its theme was 'Fuga Mundi' and it rejected all modern biblical study."
      ],
      correctCorrection: 0,
      explanation: "Pope John XXIII convoked Vatican II on October 11, 1962. When he died during the inter-sessions, Pope Paul VI reconvened it. Its theme was 'Aggiornamento' (bringing up to date; breath of fresh air), a Renaissance of the Church producing 16 Documents (p. 20).",
      tags: ["Second Vatican Council II", "Pope John XXIII", "October 11, 1962", "Paul VI", "Aggiornamento", "16 Documents"]
    },
    {
      id: "VII-09",
      section: "VII",
      type: "match",
      difficulty: "hard",
      question: "Match each post-Vatican II milestone (1964–2013) to its significance:",
      pairs: [
        { left: "1964 (Jerusalem)", right: "Pope Paul VI and Patriarch Athenagoras I met; excommunications of 1054 were lifted" },
        { left: "1968", right: "Paul VI issued Humanae Vitae" },
        { left: "1978", right: "Year of the three popes (Paul VI, John Paul I, John Paul II)" },
        { left: "Nov 9, 1989 & 2000", right: "Fall of Berlin Wall (John Paul II influential in fall of Communism) & Great Jubilee Year purification of memory" },
        { left: "2005 & 2013", right: "Joseph Ratzinger elected Benedict XVI (2005; resigned 2013, first pope to resign since Celestine V in 1294); Francis elected first Latin American & Jesuit pope (2013)" }
      ],
      explanation: "Page 21 also notes Archbishop Oscar Romero (martyr, shot by a Cartel for speaking out against illegal drug trade and violence) and lists Leo XIV at the close of the section.",
      tags: ["1964", "Patriarch Athenagoras I", "1968", "Humanae Vitae", "1978", "Year of the three popes", "John Paul I", "John Paul II", "Berlin Wall", "Great Jubilee Year", "purification of memory", "2005", "Joseph Ratzinger", "Benedict XVI", "2013", "Francis", "Archbishop Oscar Romero", "Leo XIV"]
    },
    {
      id: "VII-10",
      section: "VII",
      type: "short",
      difficulty: "medium",
      question: "Which martyr-archbishop in the contemporary era was assassinated in 1980 in El Salvador after speaking out against military repression, violence, and injustice?",
      correctAnswer: ["Archbishop Oscar Romero", "Oscar Romero", "Romero"],
      acceptedKeywords: ["romero"],
      explanation: "Archbishop Oscar Romero was assassinated in 1980 in El Salvador for speaking out against military repression, violence, and injustice (your reviewer briefly notes he spoke out against violence/illegal trade).",
      tags: ["Archbishop Oscar Romero"]
    },
    {
      id: "VII-11",
      section: "VII",
      type: "order",
      difficulty: "hard",
      question: "Put these Modern & Contemporary Era milestones in chronological order:",
      items: [
        "Bastille Day / French Revolution begins (July 14, 1789)",
        "Dogma of the Immaculate Conception defined (Dec 8, 1854)",
        "Rerum Novarum issued by Leo XIII (1891)",
        "Outbreak of World War I (July 28, 1914)",
        "Lateran Treaty signed (Feb 11, 1929)",
        "Second Vatican Council convoked (Oct 11, 1962)"
      ],
      correctAnswer: [
        "Bastille Day / French Revolution begins (July 14, 1789)",
        "Dogma of the Immaculate Conception defined (Dec 8, 1854)",
        "Rerum Novarum issued by Leo XIII (1891)",
        "Outbreak of World War I (July 28, 1914)",
        "Lateran Treaty signed (Feb 11, 1929)",
        "Second Vatican Council convoked (Oct 11, 1962)"
      ],
      explanation: "1789 (Bastille Day) -> 1854 (Immaculate Conception) -> 1891 (Rerum Novarum) -> 1914 (WWI) -> 1929 (Lateran Treaty) -> 1962 (Vatican II).",
      tags: ["1789", "1854", "1891", "1914", "1929", "1962"]
    },
    {
      id: "VII-12",
      section: "VII",
      type: "multi",
      difficulty: "hard",
      question: "Which actions were taken by Pope Pius X in response to Modernism and Church governance? (Select all that apply)",
      options: [
        "Issued Lamentabili, condemning Modernist propositions on Revelation, Church, Sacraments, and Bible",
        "Issued Pascendi (paired with the Oath against Modernism)",
        "Led the re-codification of the Canon Law",
        "Issued Humanae Vitae in 1968"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "Pages 20–21 list Pius X's anti-Modernist measures (Lamentabili, Pascendi / Oath of Modernism) and the re-codification of Canon Law. Humanae Vitae (1968) was issued by Pope Paul VI.",
      tags: ["Pius X", "Lamentabili", "Pascendi", "Canon Law"]
    },
    {
      id: "VII-13",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "Which pairing of post-Vatican II events from pages 21–22 is completely accurate?",
      options: [
        "1968: Paul VI issues Humanae Vitae; 1978: Year of the three popes (Paul VI, John Paul I, John Paul II); 2000: Great Jubilee Year ('purification of memory' apology by John Paul II).",
        "1968: John Paul II issues Rerum Novarum; 1978: Fall of the Berlin Wall; 2000: Vatican II opens.",
        "1964: Benedict XVI lifts the 1054 excommunications; 2013: Pius XII defines the Assumption.",
        "1989: Lateran Treaty signed; 2005: Francis elected first Jesuit pope."
      ],
      correctAnswer: 0,
      explanation: "Page 21–22 records: 1964 (Paul VI & Athenagoras I lift 1054 excommunications), 1968 (Humanae Vitae), 1978 (Year of the three popes), Nov 9, 1989 (Fall of Berlin Wall / Fall of Communism), 2000 (Great Jubilee Year / purification of memory), 2005 (Benedict XVI elected, resigned 2013), 2013 (Francis), and Leo XIV.",
      tags: ["Humanae Vitae", "1978", "Great Jubilee Year", "purification of memory", "Berlin Wall", "Leo XIV"]
    },

    // =========================================================================
    // NEW: ADDITIONS FROM UPDATED REVIEWER (v2)
    // =========================================================================
    {
      id: "VI-12",
      section: "VI",
      type: "tf",
      difficulty: "hard",
      question: "True or False (with correction): Martin Luther's primary intention in posting the 95 Theses was to permanently divide the Church and found a new religion.",
      isTrue: false,
      correctionOptions: [
        "Luther did NOT intend to divide the Church but to reform it from within; it was his followers who exaggerated his claims and formed separate Protestant groups.",
        "Luther intended to found the Anglican Church by marrying Anne Boleyn.",
        "Luther posted the 95 Theses to support the sale of indulgences for St. Peter's."
      ],
      correctCorrection: 0,
      explanation: "The reviewer (p. 15) explicitly states: 'Luther did not intend to divide the Church but to reform it.' Protestant denominations (Zwingli's Reformed, Calvin's Presbyterian) arose when his followers went further than he intended.",
      tags: ["Martin Luther", "reform not divide", "Zwingli", "Calvin", "Reformed", "Presbyterian"]
    },
    {
      id: "VI-13",
      section: "VI",
      type: "mcq",
      difficulty: "hard",
      question: "What was the theological foundation of The Reduccion, and why did it end?",
      options: [
        "It was based on the conviction that saving souls requires everyone to become members of the Church; it was cut short when Spain ceded some territories to Portugal.",
        "It was a Franciscan mission in Africa aimed at abolishing the Inquisition; it ended after Trent.",
        "It was a Dominican crusade in France that ended when Martin V was elected in 1417.",
        "It was a Spanish colonial tax system that ended when the Philippines became independent."
      ],
      correctAnswer: 0,
      explanation: "Pages 17–18: The Reduccion (Jesuit settlements in Brazil, Uruguay, Paraguay, Argentina) was grounded in the idea that saving souls requires Church membership. Very successful economically, it was cut short when Spain ceded some territories to Portugal.",
      tags: ["Reduccion", "Jesuits", "save souls", "members of the Church", "Spain ceded territories to Portugal"]
    },
    {
      id: "VII-14",
      section: "VII",
      type: "multi",
      difficulty: "hard",
      question: "Which were direct results of the French Revolution listed in the reviewer? (Select all that apply)",
      options: [
        "National Constituent Assembly placed the Church under civil control via the Civil Constitution of the Clergy",
        "Reign of Terror by the Jacobins under Maximilien Robespierre",
        "Abolition of Monarchies; people elect their leaders; birth of Republics and Democracies",
        "Enlightenment philosophies and political ideologies became more popular",
        "Lateran Treaty was signed, making Vatican City independent"
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "Pages 18–19: National Constituent Assembly + Civil Constitution of the Clergy, Reign of Terror (Robespierre), Abolition of Monarchies / birth of Republics and Democracies, and the spread of Enlightenment ideologies are all listed results. The Lateran Treaty (1929) belongs to Pius XI's era, not the Revolution.",
      tags: ["National Constituent Assembly", "Civil Constitution of the Clergy", "Reign of Terror", "Jacobins", "Abolition of Monarchies", "Republics", "Democracies", "Enlightenment"]
    },
    {
      id: "VII-15",
      section: "VII",
      type: "mcq",
      difficulty: "hard",
      question: "What did the Lateran Treaty (Feb 11, 1929) specifically resolve regarding Church and Italian state territory?",
      options: [
        "Italy returned contested territories (the former Papal States) and left Vatican City as an independent sovereign state — the smallest country in the world — under Pius XI.",
        "It permanently transferred the papal seat from Rome to Avignon.",
        "It was an agreement between Spain and the Holy See to evangelise the Philippines.",
        "It abolished all papal temporal authority and merged the Church into the Italian state."
      ],
      correctAnswer: 0,
      explanation: "Pages 20: The Lateran Treaty resolved the 'Roman Question' — Italy returned the contested territories (the reviewer notes 'Kinuha charlemagne and naiwan vatican city') and Vatican City became an independent state, the smallest in the world, under Pius XI.",
      tags: ["Lateran Treaty", "February 11, 1929", "Pius XI", "Vatican City", "smallest country", "Roman Question"]
    },

    // =========================================================================
    // SUMMARY: SOCIAL TEACHINGS OF THE CHURCH (STC)
    // =========================================================================
    {
      id: "SUM-01",
      section: "SUMMARY",
      type: "multi",
      difficulty: "hard",
      question: "According to the 'Summary of the History of the Social Teachings of the Church' (p. 21), which statements accurately describe STC? (Select all that apply)",
      options: [
        "Social teachings are intrinsic in the life of the Church ('a divine order and command') and attest to its enduring love for society and its welfare.",
        "STC proved that faith and science are not against each other.",
        "Though STC came sporadically, it was still at the core of the Church's missionary and evangelizing works.",
        "Its closing motto is 'Deep in History, Deep in Scripture, Deep in Christ'.",
        "STC began only after 1962 and has no roots in Scripture or early Church history."
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation: "All four first statements are directly from page 21's Summary. STC is intrinsic to the Church's life, proves faith and science harmonize, and is 'Deep in History, Deep in Scripture, Deep in Christ.'",
      tags: ["Social Teachings of the Church", "intrinsic", "faith and science", "Deep in History, Deep in Scripture, Deep in Christ"]
    },

    // =========================================================================
    // CROSS-ERA SYNTHESIS & CHRONOLOGY
    // =========================================================================
    {
      id: "CROSS-01",
      section: "CROSS_ERA",
      type: "order",
      difficulty: "hard",
      question: "Cross-Era Sequencing: Put these landmark Church-State & Ecumenical turning points in chronological order:",
      items: [
        "Edict of Milan under Constantine (313 AD)",
        "Charlemagne crowned Holy Roman Emperor (800 AD)",
        "Great Schism between East and West (1054)",
        "Council of Trent (Counter-Reformation, 16th c.)",
        "Lateran Treaty (1929)",
        "Lifting of the 1054 excommunications by Paul VI & Athenagoras I (1964)"
      ],
      correctAnswer: [
        "Edict of Milan under Constantine (313 AD)",
        "Charlemagne crowned Holy Roman Emperor (800 AD)",
        "Great Schism between East and West (1054)",
        "Council of Trent (Counter-Reformation, 16th c.)",
        "Lateran Treaty (1929)",
        "Lifting of the 1054 excommunications by Paul VI & Athenagoras I (1964)"
      ],
      explanation: "313 (Edict of Milan ends Roman persecution) -> 800 (Charlemagne crowned) -> 1054 (East-West Schism) -> 16th c. (Council of Trent) -> 1929 (Lateran Treaty creates Vatican City) -> 1964 (1054 excommunications lifted).",
      tags: ["Cross-Era", "Edict of Milan", "Charlemagne", "Great Schism", "Council of Trent", "Lateran Treaty", "1964"]
    },
    {
      id: "CROSS-02",
      section: "CROSS_ERA",
      type: "mcq",
      difficulty: "hard",
      question: "Which cause-and-effect chain connects Medieval Feudalism to the 16th-century Reformation and Counter-Reformation?",
      options: [
        "Feudal bishops became corrupt temporal landlords -> Cluny/Mendicant & Gregorian Reforms sought spiritual renewal -> later Renaissance-era abuse of indulgences for St. Peter's Basilica triggered Luther's 95 Theses (1517) -> Council of Trent reformed seminaries and affirmed Catholic doctrine.",
        "Feudalism abolished all monasteries -> Luther invented the printing press -> Council of Constance banned the Bible.",
        "The Great Schism of 1054 caused Henry VIII to marry Catherine of Aragon -> Pope Gregory VII issued Rerum Novarum.",
        "The Enlightenment caused the Fall of Rome -> Constantine issued the Syllabus of Errors."
      ],
      correctAnswer: 0,
      explanation: "Church history is a chain of crisis and reform: feudal corruption prompted Cluny (909) and Gregorian Reform (1073); later clerical abuses (selling indulgences for St. Peter's) sparked Luther (1517), which the Church answered at Trent (seminaries, Holy Office, nunciatures).",
      tags: ["Cross-Era", "Feudalism", "Cluny", "Gregorian Reform", "Luther", "Council of Trent"]
    },
    {
      id: "CROSS-03",
      section: "CROSS_ERA",
      type: "mcq",
      difficulty: "hard",
      question: "Compare the two 'Magna Cartas' mentioned in the reviewer: the Magna Carta of 1215 and the 'Magna Carta of Social Doctrine' (1891). Which pairing is accurate?",
      options: [
        "1215 Magna Carta (drafted by Stephen Langton for King John) limited royal power and freed the English Church from political affairs; 1891 Rerum Novarum (by Leo XIII) defended industrial workers' dignity and rights.",
        "1215 Magna Carta was written by Pope Innocent III to start the Crusades; 1891 Rerum Novarum defined Papal Infallibility.",
        "Both documents were written by Pope Pius IX at the First Vatican Council.",
        "1215 Magna Carta created the University system; 1891 Rerum Novarum created the hospital system."
      ],
      correctAnswer: 0,
      explanation: "Stephen Langton drafted the 1215 Magna Carta amid King John's struggle with Innocent III ('No one is above the law', Church freedom). Leo XIII issued Rerum Novarum in 1891, earning the title 'Magna Carta of Social Doctrine' for defending workers during the Industrial Revolution.",
      tags: ["Magna Carta", "Rerum Novarum", "Stephen Langton", "Leo XIII"]
    },
    {
      id: "CROSS-04",
      section: "CROSS_ERA",
      type: "order",
      difficulty: "hard",
      question: "Trace the Papacy's relationship with temporal/territorial power by ordering these events chronologically:",
      items: [
        "Donation of Pepin creates foundation of Papal States (751 AD)",
        "Dictatus Papae claims absolute spiritual and temporal papal power (1073)",
        "Clement V stays in France, beginning the Avignon Papacy (1305)",
        "Restoration of Louis XVIII restores Papal States to the Pope (after Waterloo)",
        "Lateran Treaty establishes independent Vatican City (Feb 11, 1929)"
      ],
      correctAnswer: [
        "Donation of Pepin creates foundation of Papal States (751 AD)",
        "Dictatus Papae claims absolute spiritual and temporal papal power (1073)",
        "Clement V stays in France, beginning the Avignon Papacy (1305)",
        "Restoration of Louis XVIII restores Papal States to the Pope (after Waterloo)",
        "Lateran Treaty establishes independent Vatican City (Feb 11, 1929)"
      ],
      explanation: "751 (Donation of Pepin) -> 1073 (Dictatus Papae) -> 1305 (Avignon Papacy) -> 1815/post-Waterloo (Louis XVIII restores Papal States) -> 1929 (Lateran Treaty under Pius XI).",
      tags: ["Donation of Pepin", "Dictatus Papae", "Avignon Papacy", "Louis XVIII", "Lateran Treaty"]
    }
  ],

  // ===========================================================================
  // DRAG-AND-DROP TIMELINE EVENTS (Per Era)
  // ===========================================================================
  timelineEvents: [
    // Era II
    { id: "t-II-1", era: "II", year: "33 AD (May 15)", order: 1, title: "First Pentecost at the Cenacle", detail: "Descent of the Holy Spirit 50 days after Resurrection; Birthday of the Church." },
    { id: "t-II-2", era: "II", year: "ca. 49–50 AD", order: 2, title: "Council of Jerusalem", detail: "Circumcision not required for Gentiles; 4 moral/dietary laws retained." },
    { id: "t-II-3", era: "II", year: "64 AD", order: 3, title: "Fire in Rome under Nero", detail: "First emperor to persecute the Church; blamed Christians for the fire." },
    { id: "t-II-4", era: "II", year: "70 AD", order: 4, title: "Destruction of the Temple", detail: "Roman destruction of the Jerusalem Temple." },
    { id: "t-II-5", era: "II", year: "c. 107–110 AD", order: 5, title: "Ignatius of Antioch: 'Catholic'", detail: "Called the Church 'Catholic' (universal); wrote 7 letters on the way to Rome." },
    { id: "t-II-6", era: "II", year: "284–305 AD", order: 6, title: "Diocletian Persecution", detail: "Most severe Roman persecution; scriptures destroyed, Christians expelled from army." },
    { id: "t-II-7", era: "II", year: "313 AD", order: 7, title: "Edict of Milan (Constantine)", detail: "Ended Roman persecution after Milvian Bridge ('In Hoc Signo Vinces')." },
    { id: "t-II-8", era: "II", year: "380 AD", order: 8, title: "Edict of Thessalonica (Theodosius)", detail: "Made Christianity the state religion to unify the empire, settle disputes, and strengthen imperial authority." },

    // Era III (Early Contributions & Monasticism)
    { id: "t-III-1", era: "III", year: "ca. 100 AD", order: 9, title: "Acceptance of Christianity", detail: "Aided by Pax Romana, spiritual unrest, and hospital refuge for outcasts/sick." },
    { id: "t-III-2", era: "III", year: "End of 2nd c.", order: 10, title: "Defined Hierarchy Established", detail: "Bishop (episkopos), priest, deacon to preserve unity and Eucharist." },
    { id: "t-III-3", era: "III", year: "285 AD", order: 11, title: "St. Anthony of Egypt", detail: "Founded Christian Monasticism." },
    { id: "t-III-4", era: "III", year: "6th c.", order: 12, title: "St. Benedict & Monte Cassino", detail: "Built Monte Cassino (with twin St. Scholastica); wrote Rule 'Ora et Labora'." },

    // Era IV (Medieval Ages)
    { id: "t-IV-1", era: "IV", year: "476 AD", order: 13, title: "Fall of Rome (Romulus Augustus)", detail: "Dark Ages & Barbarian Invasions; Church becomes refuge; East becomes Byzantine Empire." },
    { id: "t-IV-1b", era: "IV", year: "732 AD", order: 13.5, title: "Battle of Tours / Poitiers (Charles Martel)", detail: "Halted a major Muslim raiding force and helped protect the West." },
    { id: "t-IV-2", era: "IV", year: "751 AD", order: 14, title: "Donation of Pepin", detail: "Pepin the Short anointed by Pope Zachary; central Italy becomes Papal States." },
    { id: "t-IV-3", era: "IV", year: "800 AD (Dec 25)", order: 15, title: "Charlemagne Crowned Emperor", detail: "First Holy Roman Emperor at St. Peter's; sparked Carolingian Renaissance." },
    { id: "t-IV-4", era: "IV", year: "909 AD", order: 16, title: "Monastery of Cluny Founded", detail: "Monastic Reform reviving St. Benedict's spirit free from political/bishop control." },
    { id: "t-IV-5", era: "IV", year: "962 AD", order: 17, title: "Otto the Great Crowned", detail: "Crowned by Pope John XIII; consolidated empire using the Church." },
    { id: "t-IV-6", era: "IV", year: "1054", order: 18, title: "The Great Schism", detail: "Final split between East (Michael I Cerularius) and West (Rome) over Filioque & primacy." },
    { id: "t-IV-7", era: "IV", year: "1073", order: 19, title: "Gregorian Reform (Gregory VII)", detail: "Dictatus Papae, Canon Law, banned Lay Investiture & Simony, enforced Clerical Celibacy." },

    // Era V (High Middle Ages)
    { id: "t-V-1", era: "V", year: "1095–1099", order: 20, title: "First Crusade (Urban II)", detail: "Called by Urban II (1095); captured Antioch and Jerusalem (1099)." },
    { id: "t-V-2", era: "V", year: "1147", order: 21, title: "Second Crusade (Eugene III)", detail: "Called by Pope Eugene III; ended in failure." },
    { id: "t-V-3", era: "V", year: "1190", order: 22, title: "Third Crusade", detail: "Philip Augustus, Frederick Barbarossa, and Richard the Lion Heart vs. Saladin." },
    { id: "t-V-4", era: "V", year: "1204", order: 23, title: "Fourth Crusade: Sack of Constantinople", detail: "Scandalous sack of Constantinople by the Crusaders." },
    { id: "t-V-5", era: "V", year: "1209 & 1216", order: 24, title: "Mendicant Orders Founded", detail: "Franciscans (Francis of Assisi, 1209) & Dominicans (Dominic de Guzman, 1216)." },
    { id: "t-V-6", era: "V", year: "1215", order: 25, title: "Magna Carta", detail: "Drafted by Stephen Langton for King John amid struggle with Innocent III." },
    { id: "t-V-7", era: "V", year: "1305–1378", order: 26, title: "Avignon Papacy", detail: "Clement V stayed in France (1305) until Gregory XI returned to Rome (1378)." },
    { id: "t-V-8", era: "V", year: "1378–1417", order: 27, title: "Great Western Schism -> Constance", detail: "Urban VI vs. Clement VII; Council of Pisa; Council of Constance elected Martin V (1417)." },

    // Era VI (Reformation, Counter-Reformation & 16th c.)
    { id: "t-VI-1", era: "VI", year: "1494", order: 28, title: "Treaty of Tordesillas", detail: "Pope Alexander VI (Inter Caetera) divided New World between Spain and Portugal." },
    { id: "t-VI-2", era: "VI", year: "1517", order: 29, title: "Luther's 95 Theses", detail: "Posted in Wittenberg against abuse of indulgences for St. Peter's Basilica." },
    { id: "t-VI-3", era: "VI", year: "1521", order: 30, title: "Spaniards Arrive in Philippines", detail: "Following Cortes's Conquest of Mexico (1519)." },
    { id: "t-VI-4", era: "VI", year: "1527 (May 6)", order: 31, title: "The Sack of Rome", detail: "Major 16th-century crisis listed in reviewer." },
    { id: "t-VI-5", era: "VI", year: "1531", order: 32, title: "Our Lady of Guadalupe", detail: "Apparition to Juan Diego." },
    { id: "t-VI-6", era: "VI", year: "1540", order: 33, title: "Society of Jesus (Jesuits) Founded", detail: "Established by St. Ignatius of Loyola; led Reduccion in South America." },
    { id: "t-VI-7", era: "VI", year: "1582 (Oct)", order: 34, title: "Gregorian Calendar", detail: "Pope Gregory XIII's Inter Gravissimas replaced Julian Calendar (365.2426 days)." },
    { id: "t-VI-8", era: "VI", year: "1591 (Apr 18)", order: 35, title: "Bulla Cum Sicuti", detail: "Pope Gregory XIV abolished native slavery in the Philippines under pain of excommunication." },

    // Era VII (Modern & Contemporary)
    { id: "t-VII-1", era: "VII", year: "1789 (Jul 14)", order: 36, title: "Bastille Day / French Revolution", detail: "Civil Constitution of the Clergy, Reign of Terror, rise of Napoleon." },
    { id: "t-VII-2", era: "VII", year: "1854 (Dec 8)", order: 37, title: "Dogma of Immaculate Conception", detail: "Defined by Pope Pius IX in Papal Bull Ineffabilis Deus." },
    { id: "t-VII-3", era: "VII", year: "1891", order: 38, title: "Rerum Novarum (Leo XIII)", detail: "Magna Carta of Social Doctrine defending industrial workers' dignity." },
    { id: "t-VII-4", era: "VII", year: "1914 (Jul 28)", order: 39, title: "Outbreak of World War I", detail: "Assassination of Archduke Francis Ferdinand; Benedict XV declared neutrality." },
    { id: "t-VII-5", era: "VII", year: "1917 (May 13)", order: 40, title: "Fatima Apparition", detail: "Mary appeared to three children, showing hell, purgatory, and heaven." },
    { id: "t-VII-6", era: "VII", year: "1929 (Feb 11)", order: 41, title: "Lateran Treaty (Pius XI)", detail: "Vatican became independent of Italy and smallest country in the world." },
    { id: "t-VII-7", era: "VII", year: "1962 (Oct 11)", order: 42, title: "Second Vatican Council Opens", detail: "Convoked by John XXIII, reconvened by Paul VI; theme: Aggiornamento (16 documents)." },
    { id: "t-VII-8", era: "VII", year: "1964", order: 43, title: "1054 Excommunications Lifted", detail: "Pope Paul VI and Patriarch Athenagoras I met in Jerusalem." },
    { id: "t-VII-9", era: "VII", year: "1989 (Nov 9)", order: 44, title: "Fall of the Berlin Wall", detail: "John Paul II influential in the Fall of Communism in Europe." },
    { id: "t-VII-10", era: "VII", year: "2005 & 2013", order: 45, title: "Benedict XVI & Pope Francis", detail: "Ratzinger elected (2005, later resigned); Francis elected first Latin American & Jesuit pope (2013)." }
  ],

  // ===========================================================================
  // DRAG-AND-DROP HIERARCHY BUILDER DATA
  // ===========================================================================
  hierarchies: [
    {
      id: "h-feudal",
      title: "Medieval Feudalism Hierarchy (p. 10)",
      description: "Arrange the feudal social order from highest authority (top) to lowest (bottom).",
      levels: [
        { rank: 1, label: "King", explanation: "At the apex of the feudal pyramid, granting lands to bishops and nobles." },
        { rank: 2, label: "Bishops", explanation: "Given lands to oversee as temporal rulers/vassals—which led to corruption ('More land = more power')." },
        { rank: 3, label: "Barons & Lords", explanation: "Secular nobility holding land beneath the King and Bishops." },
        { rank: 4, label: "Knights", explanation: "Military vassals serving the lords and king." },
        { rank: 5, label: "Peasants / Serfs", explanation: "At the base of serfdom, working the land." }
      ]
    },
    {
      id: "h-church-auth",
      title: "Early Church Defined Authority (End of 2nd Century, p. 7)",
      description: "Order the three-fold hierarchy of Church authority from highest ('overseer') to deacon.",
      levels: [
        { rank: 1, label: "Bishop (Episkopos)", explanation: "From Greek episkopos ('overseer'): presides at Eucharist, ordains, corresponds with other churches, focus of unity." },
        { rank: 2, label: "Priest (Presbyter)", explanation: "Senior ministers sharing in pastoral and sacramental care under the bishop." },
        { rank: 3, label: "Deacon", explanation: "Minister of service (originating from the Appointment of the Seven by laying on of hands)." }
      ]
    },
    {
      id: "h-universitas",
      title: "Medieval University Degree Progression (p. 10)",
      description: "Order the academic degrees of the medieval Universitas (established by Studium Generale) from entry to highest.",
      levels: [
        { rank: 1, label: "Bachelors", explanation: "First foundational degree in the Universitas." },
        { rank: 2, label: "Masters", explanation: "Intermediate teaching/advanced degree." },
        { rank: 3, label: "Doctorate", explanation: "Advanced scholarly degree." },
        { rank: 4, label: "Post-doctorate", explanation: "Highest level of specialized research listed in the reviewer." }
      ]
    },
    {
      id: "h-pentarchy",
      title: "The Pentarchy (5 Great Dioceses, p. 8)",
      description: "Group/order the 5 dioceses of the Pentarchy (exact order in reviewer: Jerusalem, Rome, Antioch, Constantinople, Alexandria).",
      levels: [
        { rank: 1, label: "Jerusalem", explanation: "Listed 1st in the reviewer's Pentarchy." },
        { rank: 2, label: "Rome", explanation: "Western seat of the Pope, listed 2nd." },
        { rank: 3, label: "Antioch", explanation: "Early Gentile mission center, listed 3rd." },
        { rank: 4, label: "Constantinople", explanation: "Eastern imperial capital (Byzantine Empire), listed 4th." },
        { rank: 5, label: "Alexandria", explanation: "Egyptian patriarchal see, listed 5th." }
      ]
    }
  ]
};
