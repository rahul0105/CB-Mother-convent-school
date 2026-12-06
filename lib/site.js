// ---------------------------------------------------------------
// SITE DATA — every word on the website comes from this file.
// Each text has an English (en) and Hindi (hi) version.
// Items marked "PLACEHOLDER" must be replaced with the school's
// real details before the site goes live.
// ---------------------------------------------------------------

export const site = {
  name: { en: "CB Mother Convent School", hi: "सी.बी. मदर कॉन्वेंट स्कूल" },
  shortName: { en: "CB Mother Convent", hi: "सी.बी. मदर कॉन्वेंट" },
  place: { en: "Parkash Nagar, Ghazipur (UP)", hi: "प्रकाश नगर, गाज़ीपुर (उ.प्र.)" },
  motto: { text: "तमसो मा ज्योतिर्गमय", meaning: { en: "Lead us from darkness to light", hi: "अंधकार से प्रकाश की ओर" } },

  // PLACEHOLDER: school's WhatsApp number with country code, no "+" or spaces
  whatsapp: "910000000000",
  // PLACEHOLDER: phone number shown on the site
  phoneDisplay: "+91 00000 00000",
  phoneLink: "tel:+910000000000",
  // PLACEHOLDER: add street / landmark and PIN code
  address: {
    en: "Parkash Nagar, Ghazipur, Uttar Pradesh [add landmark & PIN]",
    hi: "प्रकाश नगर, गाज़ीपुर, उत्तर प्रदेश [लैंडमार्क और पिन जोड़ें]",
  },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=CB+Mother+Convent+School+Parkash+Nagar+Ghazipur",
  // PLACEHOLDER: confirm timings with the school
  timings: [
    { day: { en: "Monday – Saturday", hi: "सोमवार – शनिवार" }, hours: { en: "8:00 AM – 2:00 PM", hi: "सुबह 8:00 – दोपहर 2:00" } },
    { day: { en: "Office (admissions)", hi: "कार्यालय (प्रवेश)" }, hours: { en: "9:00 AM – 1:00 PM", hi: "सुबह 9:00 – दोपहर 1:00" } },
  ],

  nav: [
    { href: "#about", label: { en: "About", hi: "परिचय" } },
    { href: "#classes", label: { en: "Classes", hi: "कक्षाएँ" } },
    { href: "#facilities", label: { en: "Facilities", hi: "सुविधाएँ" } },
    { href: "#notices", label: { en: "Notices", hi: "सूचनाएँ" } },
    { href: "#admission", label: { en: "Admission", hi: "प्रवेश" } },
    { href: "#contact", label: { en: "Contact", hi: "संपर्क" } },
  ],

  hero: {
    badge: { en: "Admissions open · Session 2027-28", hi: "प्रवेश जारी · सत्र 2027-28" },
    title: {
      en: "Where every child learns with care and discipline.",
      hi: "जहाँ हर बच्चा प्यार और अनुशासन से सीखता है।",
    },
    subtitle: {
      en: "Nursery to Class 8 in Ghazipur. Caring teachers, a safe campus and strong basics for every child.",
      hi: "गाज़ीपुर में नर्सरी से कक्षा 8 तक। स्नेही शिक्षक, सुरक्षित परिसर और हर बच्चे की मज़बूत नींव।",
    },
    primaryCta: { en: "Admission enquiry", hi: "प्रवेश जानकारी" },
    secondaryCta: { en: "Call school", hi: "स्कूल को कॉल करें" },
    highlights: [
      { en: "Nursery to Class 8", hi: "नर्सरी से कक्षा 8" },
      { en: "Caring teachers", hi: "स्नेही शिक्षक" },
      { en: "Safe campus", hi: "सुरक्षित परिसर" },
    ],
  },

  stats: [
    { value: { en: "Nursery – 8", hi: "नर्सरी – 8" }, label: { en: "Classes", hi: "कक्षाएँ" } },
    { value: { en: "Open now", hi: "जारी है" }, label: { en: "Admissions 2027-28", hi: "प्रवेश 2027-28" } },
    { value: { en: "Ghazipur", hi: "गाज़ीपुर" }, label: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" } },
  ],

  about: {
    title: { en: "A school that feels like family", hi: "एक स्कूल जो परिवार जैसा है" },
    text: {
      en: "CB Mother Convent School gives children from Nursery to Class 8 a warm, disciplined place to learn. Small classes mean teachers know every child by name and parents always know how their child is doing.",
      hi: "सी.बी. मदर कॉन्वेंट स्कूल नर्सरी से कक्षा 8 तक के बच्चों को सीखने के लिए स्नेह और अनुशासन भरा माहौल देता है। छोटी कक्षाओं में शिक्षक हर बच्चे को नाम से जानते हैं और माता-पिता को बच्चे की प्रगति की पूरी जानकारी रहती है।",
    },
    points: [
      { en: "Strong basics in reading, writing and maths", hi: "पढ़ने, लिखने और गणित की मज़बूत नींव" },
      { en: "Regular parent–teacher meetings", hi: "नियमित अभिभावक–शिक्षक बैठक" },
      { en: "Sports, art and cultural programmes", hi: "खेल, कला और सांस्कृतिक कार्यक्रम" },
    ],
  },

  principal: {
    // PLACEHOLDER: principal's name, photo and real message
    name: { en: "[Principal's name]", hi: "[प्रधानाचार्य का नाम]" },
    role: { en: "Principal", hi: "प्रधानाचार्य" },
    initials: "CB",
    message: {
      en: "Every child who walks through our gate is our responsibility. We want them to grow into confident, honest and kind people, and we work with parents every step of the way.",
      hi: "हमारे स्कूल में आने वाला हर बच्चा हमारी ज़िम्मेदारी है। हम चाहते हैं कि वे आत्मविश्वासी, ईमानदार और अच्छे इंसान बनें, और इसके लिए हम हर कदम पर माता-पिता के साथ हैं।",
    },
    note: { en: "Sample message — the principal's own words will go here.", hi: "नमूना संदेश — यहाँ प्रधानाचार्य जी के अपने शब्द होंगे।" },
  },

  classes: [
    {
      icon: "blocks",
      title: { en: "Pre-primary", hi: "प्री-प्राइमरी" },
      grades: { en: "Nursery · LKG · UKG", hi: "नर्सरी · एल.के.जी. · यू.के.जी." },
      text: {
        en: "Learning through play, rhymes, colours and stories. Children get ready for school with confidence.",
        hi: "खेल, कविता, रंग और कहानियों से सीखना। बच्चे आत्मविश्वास के साथ स्कूल के लिए तैयार होते हैं।",
      },
    },
    {
      icon: "book",
      title: { en: "Primary", hi: "प्राइमरी" },
      grades: { en: "Class 1 – 5", hi: "कक्षा 1 – 5" },
      text: {
        en: "Strong reading, writing and maths, along with Hindi, English, EVS, computers and art.",
        hi: "पढ़ने, लिखने और गणित पर ज़ोर, साथ में हिंदी, अंग्रेज़ी, पर्यावरण, कंप्यूटर और कला।",
      },
    },
    {
      icon: "flask",
      title: { en: "Upper primary", hi: "उच्च प्राइमरी" },
      grades: { en: "Class 6 – 8", hi: "कक्षा 6 – 8" },
      text: {
        en: "Science, maths and social studies with regular tests, projects and personal attention.",
        hi: "विज्ञान, गणित और सामाजिक अध्ययन, नियमित टेस्ट, प्रोजेक्ट और व्यक्तिगत ध्यान के साथ।",
      },
    },
  ],

  // PLACEHOLDER: confirm the real list of facilities with the school
  facilities: [
    { icon: "library", label: { en: "Library", hi: "पुस्तकालय" } },
    { icon: "computer", label: { en: "Computer lab", hi: "कंप्यूटर लैब" } },
    { icon: "ball", label: { en: "Playground", hi: "खेल का मैदान" } },
    { icon: "bus", label: { en: "School van", hi: "स्कूल वैन" } },
    { icon: "camera", label: { en: "CCTV security", hi: "सीसीटीवी सुरक्षा" } },
    { icon: "water", label: { en: "Clean drinking water", hi: "स्वच्छ पेयजल" } },
    { icon: "first", label: { en: "First aid", hi: "प्राथमिक चिकित्सा" } },
    { icon: "palette", label: { en: "Art & music", hi: "कला और संगीत" } },
  ],
  facilitiesNote: {
    en: "Example list — the school will confirm its final facilities.",
    hi: "उदाहरण सूची — अंतिम सुविधाएँ स्कूल द्वारा बताई जाएँगी।",
  },

  // Sample notices. Later the principal can update these from a Google Sheet.
  notices: [
    {
      tag: { en: "Admission", hi: "प्रवेश" },
      title: { en: "Admissions open for session 2027-28", hi: "सत्र 2027-28 के लिए प्रवेश प्रारंभ" },
      text: { en: "Forms available at the school office, Nursery to Class 8.", hi: "नर्सरी से कक्षा 8 तक के फॉर्म स्कूल कार्यालय में उपलब्ध हैं।" },
    },
    {
      tag: { en: "Holiday", hi: "अवकाश" },
      title: { en: "Winter vacation schedule", hi: "शीतकालीन अवकाश की सूचना" },
      text: { en: "Dates will be shared here and on WhatsApp.", hi: "तारीखें यहाँ और व्हाट्सऐप पर बताई जाएँगी।" },
    },
    {
      tag: { en: "Meeting", hi: "बैठक" },
      title: { en: "Parent–teacher meeting", hi: "अभिभावक–शिक्षक बैठक" },
      text: { en: "Parents are requested to attend with the report card.", hi: "अभिभावकों से अनुरोध है कि रिपोर्ट कार्ड के साथ उपस्थित हों।" },
    },
  ],
  noticesNote: { en: "Sample notices for this demo", hi: "डेमो के लिए नमूना सूचनाएँ" },

  gallery: [
    { label: { en: "Annual function", hi: "वार्षिक समारोह" }, tone: "from-[#991757] to-[#c2477f]" },
    { label: { en: "Independence Day", hi: "स्वतंत्रता दिवस" }, tone: "from-[#c9831f] to-[#f7d64a]" },
    { label: { en: "Sports day", hi: "खेल दिवस" }, tone: "from-[#2f6f5e] to-[#5aa58c]" },
    { label: { en: "Classroom", hi: "कक्षा" }, tone: "from-[#2b3f7a] to-[#5b74b8]" },
    { label: { en: "Art & craft", hi: "कला और शिल्प" }, tone: "from-[#8a4b9c] to-[#b77fc6]" },
    { label: { en: "Prize distribution", hi: "पुरस्कार वितरण" }, tone: "from-[#a3521f] to-[#d88a52]" },
  ],
  galleryNote: { en: "School photos will appear here.", hi: "यहाँ स्कूल की तस्वीरें लगेंगी।" },

  admission: {
    steps: [
      { en: "Send an enquiry or call the school", hi: "पूछताछ भेजें या स्कूल को कॉल करें" },
      { en: "Visit the school with your child", hi: "बच्चे के साथ स्कूल आएँ" },
      { en: "Submit the form and documents", hi: "फॉर्म और दस्तावेज़ जमा करें" },
      { en: "Admission confirmed", hi: "प्रवेश पक्का" },
    ],
    // Typical documents — the school will confirm its own list
    documents: [
      { en: "Child's birth certificate", hi: "बच्चे का जन्म प्रमाण पत्र" },
      { en: "Aadhaar card (child and parent)", hi: "आधार कार्ड (बच्चा और अभिभावक)" },
      { en: "4 passport-size photos", hi: "4 पासपोर्ट साइज़ फोटो" },
      { en: "Previous school TC and report card (Class 2 onwards)", hi: "पिछले स्कूल की टीसी और रिपोर्ट कार्ड (कक्षा 2 से)" },
    ],
    documentsNote: { en: "Typical documents — the school office will confirm.", hi: "सामान्य दस्तावेज़ — स्कूल कार्यालय पुष्टि करेगा।" },
    classOptions: ["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8"],
  },

  faqs: [
    {
      q: { en: "When do admissions start?", hi: "प्रवेश कब शुरू होते हैं?" },
      a: { en: "Admission enquiries for 2027-28 are open now. Send the form below or call the school for dates.", hi: "सत्र 2027-28 के लिए पूछताछ अभी जारी है। तारीखों के लिए नीचे फॉर्म भेजें या स्कूल को कॉल करें।" },
    },
    {
      q: { en: "Is there a school van?", hi: "क्या स्कूल वैन की सुविधा है?" },
      a: { en: "Please ask the school office about van routes near your area.", hi: "अपने क्षेत्र के वैन रूट के लिए कृपया स्कूल कार्यालय से पूछें।" },
    },
    {
      q: { en: "Can we visit the school before admission?", hi: "क्या प्रवेश से पहले स्कूल देखने आ सकते हैं?" },
      a: { en: "Yes. Parents are welcome during office hours.", hi: "हाँ, अभिभावक कार्यालय समय में कभी भी आ सकते हैं।" },
    },
  ],

  ui: {
    demo: {
      en: "Demo website — final photos and details will be added by the school.",
      hi: "डेमो वेबसाइट — अंतिम फोटो और जानकारी स्कूल द्वारा जोड़ी जाएगी।",
    },
    switchLang: { en: "हिंदी", hi: "English" }, // language button label
    aboutEyebrow: { en: "About us", hi: "हमारे बारे में" },
    principalEyebrow: { en: "Principal's message", hi: "प्रधानाचार्य का संदेश" },
    classesEyebrow: { en: "Classes", hi: "कक्षाएँ" },
    classesTitle: { en: "From first steps to Class 8", hi: "पहले कदम से कक्षा 8 तक" },
    facilitiesEyebrow: { en: "Facilities", hi: "सुविधाएँ" },
    facilitiesTitle: { en: "A safe place to learn and play", hi: "सीखने और खेलने की सुरक्षित जगह" },
    noticesEyebrow: { en: "Notice board", hi: "सूचना पट" },
    noticesTitle: { en: "Latest from school", hi: "स्कूल की ताज़ा सूचनाएँ" },
    galleryEyebrow: { en: "Gallery", hi: "फोटो गैलरी" },
    galleryTitle: { en: "Life at school", hi: "स्कूल की झलकियाँ" },
    admissionEyebrow: { en: "Admission 2027-28", hi: "प्रवेश 2027-28" },
    admissionTitle: { en: "Simple admission in 4 steps", hi: "4 आसान चरणों में प्रवेश" },
    documentsTitle: { en: "Documents needed", hi: "ज़रूरी दस्तावेज़" },
    formTitle: { en: "Admission enquiry", hi: "प्रवेश पूछताछ" },
    formText: {
      en: "Fill this form and your details open in WhatsApp, ready to send to the school.",
      hi: "फॉर्म भरें, आपकी जानकारी व्हाट्सऐप में खुल जाएगी — बस स्कूल को भेज दें।",
    },
    studentName: { en: "Child's name", hi: "बच्चे का नाम" },
    classLabel: { en: "Class", hi: "कक्षा" },
    classSelect: { en: "Select class", hi: "कक्षा चुनें" },
    parentName: { en: "Parent's name", hi: "अभिभावक का नाम" },
    mobile: { en: "Mobile number", hi: "मोबाइल नंबर" },
    area: { en: "Village / area", hi: "गाँव / मोहल्ला" },
    note: { en: "Message (optional)", hi: "संदेश (वैकल्पिक)" },
    submit: { en: "Send on WhatsApp", hi: "व्हाट्सऐप पर भेजें" },
    sentTitle: { en: "WhatsApp opened", hi: "व्हाट्सऐप खुल गया" },
    sentText: { en: "Press send in WhatsApp. The school will call you back.", hi: "व्हाट्सऐप में भेजें दबाएँ। स्कूल आपसे संपर्क करेगा।" },
    again: { en: "Send another enquiry", hi: "एक और पूछताछ भेजें" },
    errName: { en: "Please enter the child's name.", hi: "कृपया बच्चे का नाम लिखें।" },
    errClass: { en: "Please choose a class.", hi: "कृपया कक्षा चुनें।" },
    errParent: { en: "Please enter the parent's name.", hi: "कृपया अभिभावक का नाम लिखें।" },
    errMobile: { en: "Enter a 10-digit mobile number.", hi: "10 अंकों का मोबाइल नंबर लिखें।" },
    faqTitle: { en: "Questions parents ask", hi: "अभिभावकों के सवाल" },
    contactEyebrow: { en: "Contact", hi: "संपर्क" },
    contactTitle: { en: "Visit or call us", hi: "मिलने आएँ या कॉल करें" },
    timingsTitle: { en: "School timings", hi: "स्कूल का समय" },
    addressTitle: { en: "Address", hi: "पता" },
    mapLink: { en: "Open in Google Maps", hi: "गूगल मैप्स में खोलें" },
    callTitle: { en: "Call or WhatsApp", hi: "कॉल या व्हाट्सऐप" },
    builtBy: { en: "Website by", hi: "वेबसाइट" },
  },

  builtBy: { name: "Rahul Chourasia", url: "https://rahulchourasia.in" },
};

// Picks the right language from a { en, hi } object.
export function t(value, lang) {
  if (value && typeof value === "object" && "en" in value) return value[lang] ?? value.en;
  return value;
}

// Builds a WhatsApp "click to chat" link with a pre-filled message.
export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
