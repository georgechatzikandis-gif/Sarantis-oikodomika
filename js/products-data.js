/* =========================================================
   ΣΑΡΑΝΤΗΣ — product catalogue data (Greek + English)
   To add a product: copy one block below, change the fields
   and put its photo in assets/products/.
   ========================================================= */
window.SAR_DATA = {
  brands: {
    isomat: {
      name: "ISOMAT", color: "#e31e24", img: "assets/partners/isomat.jpg", site: "https://www.isomat.gr",
      tag: { el: "Δομικά χημικά, στεγανωτικά & κόλλες πλακιδίων", en: "Building chemicals, waterproofing & tile adhesives" },
    },
    vitex: {
      name: "VITEX", color: "#1d5fc4", img: "assets/partners/vitex.jpg", site: "https://www.vitex.gr",
      tag: { el: "Χρώματα & επικαλύψεις υψηλής ποιότητας", en: "High-quality paints & coatings" },
    },
    bauer: {
      name: "BAUER", color: "#ffd60a", img: "assets/partners/bauer.jpg", site: "https://www.netbauer.com",
      tag: { el: "Θερμοπρόσοψη, επιχρίσματα & στεγανωτικά", en: "ETICS, renders & waterproofing" },
    },
    knauf: {
      name: "KNAUF", color: "#2aa7df", img: "assets/partners/knauf.jpg", site: "https://www.knauf.gr",
      tag: { el: "Γυψοσανίδες & συστήματα ξηράς δόμησης", en: "Plasterboard & drywall systems" },
    },
    vechro: {
      name: "VECHRO", color: "#56b947", img: "assets/products/vechro-smaltoplast-extra.jpg", site: "https://www.vechro.gr",
      tag: { el: "Οικολογικά χρώματα εσωτερικών & εξωτερικών χώρων", en: "Eco-friendly interior & exterior paints" },
    },
    raider: {
      name: "RAIDER", color: "#e30613", img: "assets/products/raider-mitre-saw.jpg", site: "https://www.raider.bg",
      tag: { el: "Ηλεκτρικά εργαλεία, μηχανήματα & εργαλεία κήπου", en: "Power tools, machinery & garden tools" },
    },
    cat: {
      name: "CAT", color: "#ffcd11", img: "assets/products/cat-dx27.jpg", site: "https://www.cattools.eu",
      tag: { el: "Επαγγελματικά ηλεκτρικά εργαλεία & εργαλεία μπαταρίας", en: "Professional power & cordless tools" },
    },
    kebe: {
      name: "KEBE", color: "#1f8a6e", img: "assets/partners/kebe.jpg", site: "https://www.kebe.gr",
      tag: { el: "Κόλλες, κονιάματα & δομικά υλικά", en: "Adhesives, mortars & building materials" },
    },
  },

  products: [
    /* ---------------- ISOMAT ---------------- */
    {
      id: "isoflex-pua-590", brand: "isomat", name: "ISOFLEX-PUA 590", img: "assets/products/isomat-isoflex-pua-590.jpg", badge: "new",
      url: "https://www.isomat.gr/product/isoflex-pua-590/",
      cat: { el: "Στεγανοποίηση ταρατσών", en: "Roof waterproofing" },
      desc: { el: "Επαλειφόμενη στεγανωτική μεμβράνη πολυουρίας-πολυουρεθάνης, ενός συστατικού.",
              en: "One-component, liquid-applied polyurea-polyurethane waterproofing membrane." },
      feats: {
        el: ["Για ταράτσες, μπαλκόνια και κάτω από πλακάκια", "Γρήγορο και ομοιόμορφο στέγνωμα – ταχύτερη ολοκλήρωση έργου", "Εφαρμόζεται σε μεγάλο πάχος χωρίς φυσαλίδες"],
        en: ["For roofs, balconies and under tiles", "Fast, even curing – faster project completion", "Can be applied in thick layers without blistering"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Λευκό, γκρι", en: "White, grey" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,0–1,5 kg/m²", en: "1.0–1.5 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25 kg", en: "25 kg" } },
      ],
    },
    {
      id: "isoflex-pu-500", brand: "isomat", name: "ISOFLEX-PU 500", img: "assets/products/isomat-isoflex-pu-500.jpg",
      url: "https://www.isomat.gr/product/isoflex-pu-500/",
      cat: { el: "Στεγανοποίηση ταρατσών", en: "Roof waterproofing" },
      desc: { el: "Πολυουρεθανικό, επαλειφόμενο στεγανωτικό ταρατσών ενός συστατικού.",
              en: "One-component, liquid-applied polyurethane roof waterproofing." },
      feats: {
        el: ["Εξαιρετικές μηχανικές, χημικές και θερμικές αντοχές", "Αντοχή στην ακτινοβολία UV και στο λιμνάζον νερό", "Ελαστική, ατμοπερατή μεμβράνη χωρίς αρμούς"],
        en: ["Excellent mechanical, chemical and thermal resistance", "Resists UV radiation and standing water", "Elastic, vapour-permeable, seamless membrane"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Λευκό, γκρι", en: "White, grey" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "Περίπου 1,5 kg/m²", en: "About 1.5 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25, 12, 6, 1 kg", en: "25, 12, 6, 1 kg" } },
      ],
    },
    {
      id: "primer-pu-100", brand: "isomat", name: "PRIMER-PU 100", img: "assets/products/isomat-primer-pu-100.jpg",
      url: "https://www.isomat.gr/product/primer-pu-100/",
      cat: { el: "Αστάρια", en: "Primers" },
      desc: { el: "Πολυουρεθανικό αστάρι ενός συστατικού για πορώδεις επιφάνειες.",
              en: "One-component polyurethane primer for porous surfaces." },
      feats: {
        el: ["Εξασφαλίζει την πρόσφυση των στεγανωτικών ISOFLEX-PU", "Για σκυρόδεμα, τσιμεντοκονίες, ξύλο κ.ά."],
        en: ["Ensures adhesion of ISOFLEX-PU waterproofing", "For concrete, cement screeds, wood and more"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Διαφανές", en: "Transparent" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "200–300 g/m²", en: "200–300 g/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "17, 5, 1 kg", en: "17, 5, 1 kg" } },
      ],
    },
    {
      id: "ak-20", brand: "isomat", name: "ISOMAT AK-20", img: "assets/products/isomat-ak-20.jpg",
      url: "https://www.isomat.gr/product/isomat-ak-20/",
      cat: { el: "Κόλλες πλακιδίων", en: "Tile adhesives" },
      desc: { el: "Υψηλής ποιότητας, εύκαμπτη, ρητινούχα, τσιμεντοειδής κόλλα πλακιδίων.",
              en: "High-quality, flexible, polymer-modified cementitious tile adhesive." },
      feats: {
        el: ["Μηδενική ολίσθηση και μεγάλος ανοιχτός χρόνος", "Για τοίχο και δάπεδο, εσωτερικά και εξωτερικά", "Κατηγορία C2 TE S1"],
        en: ["Zero slip and long open time", "For walls and floors, indoors and outdoors", "Class C2 TE S1"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Γκρι, λευκή", en: "Grey, white" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,5–4,0 kg/m²", en: "1.5–4.0 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "Γκρι: 25, 5 kg · Λευκή: 25, 15, 5 kg", en: "Grey: 25, 5 kg · White: 25, 15, 5 kg" } },
      ],
    },
    {
      id: "ak-22", brand: "isomat", name: "ISOMAT AK-22", img: "assets/products/isomat-ak-22.jpg",
      url: "https://www.isomat.gr/product/isomat-ak-22/",
      cat: { el: "Κόλλες πλακιδίων", en: "Tile adhesives" },
      desc: { el: "Υψηλής ποιότητας, ιδιαίτερα εύκαμπτη, ρητινούχα, τσιμεντοειδής κόλλα πλακιδίων.",
              en: "High-quality, extra-flexible, polymer-modified cementitious tile adhesive." },
      feats: {
        el: ["Για πλακάκια μεγάλων διαστάσεων και υαλοψηφίδες", "Για ενδοδαπέδια θέρμανση, γυψοσανίδες, μεταλλικές επιφάνειες και πισίνες", "Κατηγορία C2 TE S1"],
        en: ["For large-format tiles and glass mosaics", "For underfloor heating, plasterboard, metal surfaces and pools", "Class C2 TE S1"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Γκρι, λευκή", en: "Grey, white" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,5–4,0 kg/m²", en: "1.5–4.0 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "Γκρι: 25 kg · Λευκή: 25, 5 kg", en: "Grey: 25 kg · White: 25, 5 kg" } },
      ],
    },
    {
      id: "ak-24", brand: "isomat", name: "ISOMAT AK-24 CRYSTAL GEL", img: "assets/products/isomat-ak-24-crystal-gel.jpg",
      url: "https://www.isomat.gr/product/isomat-ak-24-crystal-gel/",
      cat: { el: "Κόλλες πλακιδίων", en: "Tile adhesives" },
      desc: { el: "Ιδιαίτερα εύκαμπτη ρητινούχα κόλλα πλακιδίων με τεχνολογία Crystal Gel. Ιδανική για πλακάκια μεγάλων διαστάσεων.",
              en: "Extra-flexible polymer-modified tile adhesive with Crystal Gel technology. Ideal for large-format tiles." },
      feats: {
        el: ["Πήζει σε 3–6 ώρες – άμεση αρμολόγηση", "Κρεμώδης υφή και μηδενική ολίσθηση", "Κατηγορία C2 TE S1"],
        en: ["Sets in 3–6 hours – grout the same day", "Creamy texture and zero slip", "Class C2 TE S1"],
      },
      specs: [
        { k: { el: "Απόχρωση", en: "Colour" }, v: { el: "Λευκή", en: "White" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,5–4,0 kg/m²", en: "1.5–4.0 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25 kg", en: "25 kg" } },
      ],
    },

    /* ---------------- VITEX ---------------- */
    {
      id: "vitex-classic", brand: "vitex", name: "VITEX CLASSIC", img: "assets/products/vitex-classic.jpg",
      url: "https://www.vitex.gr/product/vitex-classic/",
      cat: { el: "Πλαστικά χρώματα", en: "Interior emulsions" },
      desc: { el: "Πλαστικό χρώμα κορυφαίας ποιότητας για εσωτερική τοιχοποιία, με άψογο, λείο ματ αποτέλεσμα.",
              en: "Top-quality emulsion paint for interior walls, with a flawless, smooth matt finish." },
      feats: {
        el: ["Ασυναγώνιστη απόδοση και καλυπτικότητα", "Υψηλή αντοχή στο συχνό πλύσιμο (Class 1)", "IAC GOLD, A+ στην ποιότητα αέρα εσωτερικών χώρων", "Πρακτικά άοσμο"],
        en: ["Outstanding coverage and spreading rate", "High resistance to frequent washing (Class 1)", "IAC GOLD, A+ indoor air quality", "Practically odourless"],
      },
      specs: [{ k: { el: "Χρήση", en: "Use" }, v: { el: "Εσωτερικοί χώροι", en: "Interior" } }],
    },
    {
      id: "acrylan-max", brand: "vitex", name: "ACRYLAN MAX", img: "assets/products/vitex-acrylan-max.jpg",
      url: "https://www.vitex.gr/product/acrylan-max/",
      cat: { el: "Ακρυλικά χρώματα", en: "Exterior acrylics" },
      desc: { el: "Νάνο-ακρυλικό ματ χρώμα τριυβριδικής (TRIBRID) νανοτεχνολογίας για εξωτερικές επιφάνειες.",
              en: "Nano-acrylic matt paint with TRIBRID nanotechnology for exterior walls." },
      feats: {
        el: ["Πολύ υψηλές αντοχές σε ακραία καιρικά φαινόμενα", "Αποτρέπει την επικάθηση ρύπων, μυκήτων και άλγης", "Στεγνώνει γρήγορα – επεκτείνει τη σεζόν βαψίματος"],
        en: ["Very high resistance to extreme weather", "Prevents dirt, fungi and algae build-up", "Dries fast – extends the painting season"],
      },
      specs: [{ k: { el: "Χρήση", en: "Use" }, v: { el: "Εξωτερικοί χώροι", en: "Exterior" } }],
    },
    {
      id: "acrylan", brand: "vitex", name: "ACRYLAN", img: "assets/products/vitex-acrylan.jpg",
      url: "https://www.vitex.gr/product/acrylan/",
      cat: { el: "Ακρυλικά χρώματα", en: "Exterior acrylics" },
      desc: { el: "100% ακρυλικό χρώμα υψηλής ποιότητας για εξωτερική χρήση.",
              en: "High-quality 100% acrylic paint for exterior use." },
      feats: {
        el: ["Μεγάλη καλυπτικότητα και απόδοση", "Εξαιρετική αντοχή στις δυσμενείς καιρικές συνθήκες", "Πιστοποιημένο ψυχρό χρώμα", "Ενισχυμένες HD αποχρώσεις για μέγιστη αντοχή"],
        en: ["High coverage and spreading rate", "Excellent resistance to harsh weather", "Certified cool paint", "Reinforced HD colours for maximum durability"],
      },
      specs: [{ k: { el: "Χρήση", en: "Use" }, v: { el: "Εξωτερικοί χώροι", en: "Exterior" } }],
    },
    {
      id: "acrylan-elastic", brand: "vitex", name: "ACRYLAN ELASTIC", img: "assets/products/vitex-acrylan-elastic.jpg",
      url: "https://www.vitex.gr/product/acrylan-elastic/",
      cat: { el: "Στεγανωτικά χρώματα", en: "Waterproof paints" },
      desc: { el: "Ελαστομερές στεγανωτικό ακρυλικό χρώμα για εξωτερικές κάθετες επιφάνειες.",
              en: "Elastomeric waterproof acrylic paint for exterior walls." },
      feats: {
        el: ["4 σε 1: μονώνει, βάφει, γεμίζει μικρορωγμές, αναπνέει", "Παραμένει ελαστικό από −25 °C έως +110 °C", "Ιδανικό για παραθαλάσσιες περιοχές", "Πιστοποιημένο ψυχρό χρώμα"],
        en: ["4 in 1: insulates, paints, fills hairline cracks, breathes", "Stays elastic from −25 °C to +110 °C", "Ideal for seaside areas", "Certified cool paint"],
      },
      specs: [{ k: { el: "Χρήση", en: "Use" }, v: { el: "Εξωτερικοί χώροι", en: "Exterior" } }],
    },

    /* ---------------- VECHRO ---------------- */
    {
      id: "smaltoplast-extra", brand: "vechro", name: "SMALTOPLAST EXTRA", img: "assets/products/vechro-smaltoplast-extra.jpg",
      url: "https://www.vechro.gr/proioda/smaltoplast-extra",
      cat: { el: "Πλαστικά χρώματα", en: "Interior emulsions" },
      desc: { el: "Οικολογικό ματ πλαστικό χρώμα εσωτερικής χρήσης, υψηλής καλυπτικότητας και λευκότητας, με άριστη αντοχή στο συχνό πλύσιμο.",
              en: "Eco-friendly matt emulsion for interiors, with high coverage and whiteness and excellent resistance to frequent washing." },
      feats: {
        el: ["Κορυφαία απόδοση και καλυπτικότητα", "Υψηλή λευκότητα", "Αντοχή στο πλύσιμο (Κλάση 1, EN 13300)", "Κλάση A+ στην ποιότητα αέρα εσωτερικών χώρων", "Χαμηλής οσμής – απλώνει θαυμάσια"],
        en: ["Top coverage and spreading rate", "High whiteness", "Washable (Class 1, EN 13300)", "A+ indoor air quality", "Low odour – spreads beautifully"],
      },
      specs: [
        { k: { el: "Χρήση", en: "Use" }, v: { el: "Εσωτερικοί χώροι · Τοίχος", en: "Interior · Walls" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "375 ml, 750 ml, 3 lt, 10 lt", en: "375 ml, 750 ml, 3 L, 10 L" } },
      ],
    },
    {
      id: "smaltoplast-silk", brand: "vechro", name: "SMALTOPLAST SILK", img: "assets/products/vechro-smaltoplast-silk.jpg",
      url: "https://www.vechro.gr/proioda/smaltoplast-silk",
      cat: { el: "Πλαστικά χρώματα", en: "Interior emulsions" },
      desc: { el: "Οικολογικό χρώμα εσωτερικής χρήσης με βελουτέ ματ φινίρισμα, για χώρους που διαμένουν άτομα με αλλεργίες και άσθμα.",
              en: "Eco-friendly interior paint with a velvet-matt finish, for homes of people with allergies and asthma." },
      feats: {
        el: ["Άοσμο και αντιμικροβιακό", "Μόνιμη δράση κατά της μούχλας", "Δε λεκιάζει – εύκολο καθάρισμα", "Αντοχή στο πλύσιμο (Κλάση 1, EN 13300)", "A+ ποιότητα αέρα εσωτερικών χώρων"],
        en: ["Odourless and antimicrobial", "Long-lasting protection against mould", "Stain-resistant – easy to clean", "Washable (Class 1, EN 13300)", "A+ indoor air quality"],
      },
      specs: [
        { k: { el: "Χρήση", en: "Use" }, v: { el: "Εσωτερικοί χώροι · Τοίχος", en: "Interior · Walls" } },
      ],
    },
    {
      id: "smaltoplast-kitchen-bath", brand: "vechro", name: "SMALTOPLAST KITCHEN & BATH", img: "assets/products/vechro-smaltoplast-kitchen-bath.jpg",
      url: "https://www.vechro.gr/proioda/smaltoplast-kitchen-and-bath",
      cat: { el: "Πλαστικά χρώματα", en: "Interior emulsions" },
      desc: { el: "Αντιμυκητιακό ματ πλαστικό οικολογικό χρώμα εσωτερικής χρήσης. Ιδανικό για μπάνια και κουζίνες.",
              en: "Anti-fungal, eco-friendly matt emulsion for interiors. Ideal for bathrooms and kitchens." },
      feats: {
        el: ["Οικολογικό αντιμυκητιακό", "Αντοχή στο πλύσιμο (Κλάση 1, EN 13300)", "Υψηλή καλυπτικότητα και λευκότητα", "Δουλεύεται εύκολα – απλώνει θαυμάσια"],
        en: ["Eco-friendly anti-fungal", "Washable (Class 1, EN 13300)", "High coverage and whiteness", "Easy to apply – spreads beautifully"],
      },
      specs: [
        { k: { el: "Χρήση", en: "Use" }, v: { el: "Μπάνια & κουζίνες · Τοίχος", en: "Bathrooms & kitchens · Walls" } },
      ],
    },
    {
      id: "smaltoplast-acrylic", brand: "vechro", name: "SMALTOPLAST 100% ACRYLIC", img: "assets/products/vechro-smaltoplast-acrylic.jpg",
      url: "https://www.vechro.gr/proioda/smaltoplast-100-akryliko",
      cat: { el: "Ακρυλικά χρώματα", en: "Exterior acrylics" },
      desc: { el: "Οικολογικό 100% ακρυλικό χρώμα εξαιρετικής ποιότητας για εξωτερικές επιφάνειες, με μακροχρόνια προστασία.",
              en: "Eco-friendly, top-quality 100% acrylic paint for exterior surfaces, with long-lasting protection." },
      feats: {
        el: ["Υψηλή αντοχή στις δυσμενείς καιρικές συνθήκες", "Αντοχή στην υπεριώδη ακτινοβολία και στα αλκάλια", "Εξαιρετική πρόσφυση και καλή αδιαβροχοποίηση", "Ψυχρό ανακλαστικό χρώμα, χαμηλής οσμής"],
        en: ["High resistance to harsh weather", "Resists UV radiation and alkalis", "Excellent adhesion and good water-proofing", "Cool reflective paint, low odour"],
      },
      specs: [
        { k: { el: "Χρήση", en: "Use" }, v: { el: "Εξωτερικοί χώροι · Τοίχος, μπετόν", en: "Exterior · Walls, concrete" } },
      ],
    },
    {
      id: "pro-fiber-elastic", brand: "vechro", name: "VECHRO PRO FIBER ELASTIC", img: "assets/products/vechro-pro-fiber-elastic.jpg",
      url: "https://www.vechro.gr/proioda/vechro-pro-fiber-elastic",
      cat: { el: "Στεγανωτικά χρώματα", en: "Waterproof paints" },
      desc: { el: "Ινοπλισμένο ελαστομερές ακρυλικό χρώμα εξωτερικής τοιχοποιίας, που καλύπτει και γεφυρώνει τις ρωγμές.",
              en: "Fibre-reinforced elastomeric acrylic paint for exterior walls that covers and bridges cracks." },
      feats: {
        el: ["Ενισχυμένη ικανότητα γεφύρωσης ρωγμών", "Ελαστικό ακόμα και στους −20 °C", "Ενισχυμένη υδροφοβία – μη περατό από το νερό (DIN EN 1062-3)", "Υψηλή αντοχή στην UV ακτινοβολία – λιγότεροι ρύποι", "Ιδανικό και για ανακαίνιση θερμοπροσόψεων"],
        en: ["Enhanced crack-bridging ability", "Stays elastic even at −20 °C", "Enhanced water repellency – waterproof (DIN EN 1062-3)", "High UV resistance – stays cleaner", "Also ideal for renovating ETICS façades"],
      },
      specs: [
        { k: { el: "Χρήση", en: "Use" }, v: { el: "Εξωτερικοί χώροι · Τοίχος", en: "Exterior · Walls" } },
      ],
    },

    /* ---------------- BAUER ---------------- */
    {
      id: "ecoflex-gel", brand: "bauer", name: "Ecoflex Gel", img: "assets/products/bauer-ecoflex-gel.jpg",
      url: "https://netbauer.com/el/product/ecoflex-gel/",
      cat: { el: "Θερμοπρόσοψη", en: "External insulation (ETICS)" },
      desc: { el: "Οπλισμένο, πολυμερώς τροποποιημένο τσιμεντοειδές κονίαμα συγκόλλησης και ενίσχυσης για θερμομονωτικές πλάκες.",
              en: "Fibre-reinforced, polymer-modified cementitious adhesive and base coat for insulation boards." },
      feats: {
        el: ["Συγκόλληση και βασική στρώση πλακών EPS, XPS, ορυκτοβάμβακα", "Μηδενική ολίσθηση και παρατεταμένος ανοιχτός χρόνος", "Ανθεκτικό στη φωτιά – Α1, άκαυστο"],
        en: ["Bonds and base-coats EPS, XPS and mineral-wool boards", "Zero slip and extended open time", "Fire-resistant – class A1, non-combustible"],
      },
      specs: [
        { k: { el: "Χρώμα", en: "Colour" }, v: { el: "Λευκό, γκρι", en: "White, grey" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "Κόλλα ≈ 2,0–5,0 kg/m² · Βασική στρώση ≈ 1,3–1,5 kg/m²/mm", en: "Adhesive ≈ 2.0–5.0 kg/m² · Base coat ≈ 1.3–1.5 kg/m²/mm" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25 kg", en: "25 kg" } },
      ],
    },
    {
      id: "kapa-11", brand: "bauer", name: "Kapa 11", img: "assets/products/bauer-kapa-11.jpg",
      url: "https://netbauer.com/el/product/kapa-11-2/",
      cat: { el: "Θερμοπρόσοψη", en: "External insulation (ETICS)" },
      desc: { el: "Πολυμερικά τροποποιημένο και οπλισμένο τσιμεντοειδές κονίαμα συγκόλλησης και ενίσχυσης για θερμομονωτικές πλάκες και συστήματα προσόψεων.",
              en: "Polymer-modified, fibre-reinforced cementitious adhesive and base coat for insulation boards and façade systems." },
      feats: {
        el: ["Υψηλή αντοχή σε καιρικές επιδράσεις και θερμικές μεταβολές", "Αντισταθμισμένη συρρίκνωση – αποτρέπει τη ρηγμάτωση", "Ανθεκτικό στη φωτιά – Α1, άκαυστο"],
        en: ["High resistance to weather and temperature changes", "Shrinkage-compensated – prevents cracking", "Fire-resistant – class A1, non-combustible"],
      },
      specs: [
        { k: { el: "Χρώμα", en: "Colour" }, v: { el: "Λευκό, γκρι", en: "White, grey" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "Κόλλα ≈ 2,0–5,0 kg/m² · Βασική στρώση ≈ 1,3–1,5 kg/m²/mm", en: "Adhesive ≈ 2.0–5.0 kg/m² · Base coat ≈ 1.3–1.5 kg/m²/mm" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25 kg", en: "25 kg" } },
      ],
    },
    {
      id: "kapa-flex", brand: "bauer", name: "Kapa Flex", img: "assets/products/bauer-kapa-flex.jpg",
      url: "https://netbauer.com/el/product/kapa-flex-2/",
      cat: { el: "Επιχρίσματα", en: "Renders" },
      desc: { el: "Υψηλής ποιότητας έγχρωμο ακρυλικό επίχρισμα, υψηλής ευκαμψίας, για ανθεκτικά και υδατοαπωθητικά διακοσμητικά τελειώματα.",
              en: "High-quality, highly flexible coloured acrylic render for durable, water-repellent decorative finishes." },
      feats: {
        el: ["Τελικό επίχρισμα για συστήματα θερμοπρόσοψης", "Αδιάβροχο (W3) και διαπνέον (V2)", "Απεριόριστες αποχρώσεις και υφές"],
        en: ["Finishing render for ETICS systems", "Water-resistant (W3) and breathable (V2)", "Unlimited colours and textures"],
      },
      specs: [
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,0 mm ≈ 1,8 · 1,2 mm ≈ 2,2 · 1,5 mm ≈ 2,7 kg/m²", en: "1.0 mm ≈ 1.8 · 1.2 mm ≈ 2.2 · 1.5 mm ≈ 2.7 kg/m²" } },
      ],
    },
    {
      id: "monokapa-flex", brand: "bauer", name: "Monokapa Flex", img: "assets/products/bauer-monokapa-flex.jpg",
      url: "https://netbauer.com/el/product/monokapa-flex-2/",
      cat: { el: "Επιχρίσματα", en: "Renders" },
      desc: { el: "Εξαιρετικά εύκαμπτο χρωματιστό ακρυλικό επίχρισμα για ανθεκτικά και αδιάβροχα διακοσμητικά φινιρίσματα.",
              en: "Extra-flexible coloured acrylic render for durable, waterproof decorative finishes." },
      feats: {
        el: ["Αντικαθιστά σοβά και χρώμα σε μία μόνο στρώση", "Αδιάβροχο (W3) και αναπνεύσιμο (V2)", "Αντίδραση στη φωτιά A2-s1,d0"],
        en: ["Replaces plaster and paint in a single coat", "Waterproof (W3) and breathable (V2)", "Fire rating A2-s1,d0"],
      },
      specs: [
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "0,8 mm ≈ 1,44 έως 2,0 mm ≈ 3,0 kg/m²", en: "0.8 mm ≈ 1.44 to 2.0 mm ≈ 3.0 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "25 kg", en: "25 kg" } },
      ],
    },
    {
      id: "kapagrip", brand: "bauer", name: "Kapagrip", img: "assets/products/bauer-kapagrip.jpg",
      url: "https://netbauer.com/el/product/kapagrip-2/",
      cat: { el: "Αστάρια", en: "Primers" },
      desc: { el: "Αστάρι από συνθετική ρητίνη και χαλαζιακή άμμο για την ενίσχυση της πρόσφυσης σε απορροφητικά υποστρώματα.",
              en: "Synthetic-resin and quartz-sand primer that boosts adhesion on absorbent substrates." },
      feats: {
        el: ["Τραχιά επιφάνεια για ανώτερη πρόσφυση", "Και πάνω σε υφιστάμενα πλακίδια", "Εφαρμογή με ρολό, βούρτσα ή airless"],
        en: ["Rough surface for superior adhesion", "Also over existing tiles", "Apply by roller, brush or airless spray"],
      },
      specs: [
        { k: { el: "Χρώμα", en: "Colour" }, v: { el: "Κόκκινο, λευκό, έγχρωμο", en: "Red, white, coloured" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "≈ 0,10–0,20 kg/m²", en: "≈ 0.10–0.20 kg/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "1, 5, 20 kg", en: "1, 5, 20 kg" } },
      ],
    },
    {
      id: "monoflex-nano-hybrid", brand: "bauer", name: "Monoflex Nano-Hybrid", img: "assets/products/bauer-monoflex-nano-hybrid.jpg", badge: "new",
      url: "https://netbauer.com/el/product/monoflex-nano-hybrid-2/",
      cat: { el: "Στεγανοποίηση ταρατσών", en: "Roof waterproofing" },
      desc: { el: "Ενός συστατικού, εξαιρετικά ελαστική και ανθεκτική μεμβράνη στεγανοποίησης ταρατσών με νανοτροποποιημένες ρητίνες.",
              en: "One-component, highly elastic and durable roof waterproofing membrane with nano-modified resins." },
      feats: {
        el: ["Γεφυρώνει ρωγμές άνω των 2 mm", "Ανακλά πάνω από το 98% της ηλιακής ενέργειας – έως 20% λιγότερο κόστος ψύξης", "Μεγάλη διάρκεια ζωής (10 έτη), συνήθως χωρίς αστάρι"],
        en: ["Bridges cracks over 2 mm", "Reflects over 98% of solar energy – up to 20% lower cooling costs", "Long life (10 years), usually no primer needed"],
      },
      specs: [
        { k: { el: "Χρώμα", en: "Colour" }, v: { el: "Λευκό", en: "White" } },
        { k: { el: "Κατανάλωση", en: "Consumption" }, v: { el: "1,3 kg/mm/m²", en: "1.3 kg/mm/m²" } },
        { k: { el: "Συσκευασία", en: "Packaging" }, v: { el: "1, 5, 13 kg", en: "1, 5, 13 kg" } },
      ],
    },

    /* ---------------- RAIDER & CAT tools ---------------- */
    {
      id: "raider-generator", brand: "raider", name: "RAIDER Γεννήτρια βενζίνης 7.0 HP", nameEn: "RAIDER Petrol generator 7.0 HP", img: "assets/products/raider-generator.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Μηχανήματα", en: "Machinery" },
      desc: { el: "Φορητή γεννήτρια βενζίνης με κινητήρα 7.0 HP, για ρεύμα στο εργοτάξιο, στο χωράφι ή σε διακοπή ρεύματος.", en: "Portable 7.0 HP petrol generator for power on site, in the field or during outages." },
      feats: { el: ["Κινητήρας βενζίνης 7.0 HP", "Γερό ατσάλινο πλαίσιο με αφρώδεις λαβές", "Πίνακας με πρίζες και βολτόμετρο"], en: ["7.0 HP petrol engine", "Sturdy steel frame with foam grips", "Control panel with sockets and voltmeter"] },
      specs: [],
    },
    {
      id: "raider-compressor", brand: "raider", name: "RAIDER Αεροσυμπιεστής ιμάντα", nameEn: "RAIDER Belt air compressor", img: "assets/products/raider-compressor.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Μηχανήματα", en: "Machinery" },
      desc: { el: "Αεροσυμπιεστής με ιμάντα και μεγάλο αεροφυλάκιο, για αερόκλειδα, πιστόλια βαφής και φούσκωμα.", en: "Belt-driven air compressor with a large tank, for air tools, spray guns and inflating." },
      feats: { el: ["Μετάδοση με ιμάντα – πιο αθόρυβη και ανθεκτική λειτουργία", "Μεγάλο αεροφυλάκιο", "Τροχοί και χειρολαβή για εύκολη μεταφορά"], en: ["Belt drive – quieter, longer-lasting operation", "Large air tank", "Wheels and handle for easy moving"] },
      specs: [],
    },
    {
      id: "raider-bandsaw", brand: "raider", name: "RAIDER Pro Πριονοκορδέλα μετάλλων", nameEn: "RAIDER Pro Metal band saw", img: "assets/products/raider-bandsaw.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Φορητή πριονοκορδέλα για καθαρή κοπή σωλήνων, προφίλ και σίδερων, με βάση πάγκου.", en: "Portable band saw for clean cuts in pipes, profiles and bars, with a bench stand." },
      feats: { el: ["Καθαρή κοπή χωρίς σπινθήρες", "Βάση πάγκου με μέγγενη", "Χρησιμοποιείται και φορητά"], en: ["Clean, spark-free cutting", "Bench stand with vice", "Can also be used hand-held"] },
      specs: [],
    },
    {
      id: "raider-mitre-saw", brand: "raider", name: "RAIDER Φαλτσοπρίονο συρόμενο", nameEn: "RAIDER Sliding mitre saw", img: "assets/products/raider-mitre-saw.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Συρόμενο φαλτσοπρίονο για ακριβείς ευθείες και λοξές κοπές σε ξύλο, πατώματα και προφίλ.", en: "Sliding mitre saw for accurate straight and angled cuts in wood, flooring and profiles." },
      feats: { el: ["Συρόμενοι βραχίονες για φαρδιά κομμάτια", "Ρυθμιζόμενες γωνίες κοπής με κλίμακα", "Προστατευτικό λάμας και επεκτάσεις τραπεζιού"], en: ["Sliding rails for wide boards", "Adjustable cutting angles with scale", "Blade guard and table extensions"] },
      specs: [],
    },
    {
      id: "raider-lawn-mower", brand: "raider", name: "RAIDER Χλοοκοπτικό βενζίνης", nameEn: "RAIDER Petrol lawn mower", img: "assets/products/raider-lawn-mower.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Κήπος", en: "Garden" },
      desc: { el: "Χλοοκοπτική μηχανή βενζίνης με κάδο συλλογής, για γρήγορο και καθαρό κούρεμα του γκαζόν.", en: "Petrol lawn mower with grass bag, for fast, clean mowing." },
      feats: { el: ["Τετράχρονος κινητήρας βενζίνης", "Κάδος συλλογής χόρτου", "Πτυσσόμενη λαβή και μεγάλοι τροχοί"], en: ["Four-stroke petrol engine", "Grass collection bag", "Folding handle and large wheels"] },
      specs: [],
    },
    {
      id: "raider-cutoff-saw", brand: "raider", name: "RAIDER Δισκοπρίονο μετάλλων", nameEn: "RAIDER Metal cut-off saw", img: "assets/products/raider-cutoff-saw.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Δισκοπρίονο κοπής μετάλλων με λειαντικό δίσκο, για σίδερα, σωλήνες και προφίλ.", en: "Abrasive cut-off saw for steel bars, pipes and profiles." },
      feats: { el: ["Μεγάλος δίσκος κοπής", "Μέγγενη με γρήγορη σύσφιξη", "Σταθερή βάση και προφυλακτήρας"], en: ["Large cutting disc", "Quick-clamping vice", "Stable base and guard"] },
      specs: [],
    },
    {
      id: "raider-drill-compact", brand: "raider", name: "RAIDER Δραπανοκατσάβιδο μπαταρίας", nameEn: "RAIDER Cordless drill-driver", img: "assets/products/raider-drill-compact.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Εργαλεία μπαταρίας", en: "Cordless tools" },
      desc: { el: "Ελαφρύ και συμπαγές δραπανοκατσάβιδο μπαταρίας για βίδωμα και τρυπήματα στο σπίτι και στη δουλειά.", en: "Light, compact cordless drill-driver for screwing and drilling at home and on the job." },
      feats: { el: ["Συμπαγές και ελαφρύ", "Ρύθμιση ροπής", "Εργονομική λαβή"], en: ["Compact and lightweight", "Adjustable torque", "Ergonomic grip"] },
      specs: [],
    },
    {
      id: "raider-pro-drill", brand: "raider", name: "RAIDER Pro Δραπανοκατσάβιδο μπαταρίας", nameEn: "RAIDER Pro Cordless drill-driver", img: "assets/products/raider-pro-drill.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Εργαλεία μπαταρίας", en: "Cordless tools" },
      desc: { el: "Επαγγελματικό δραπανοκατσάβιδο μπαταρίας της σειράς RAIDER Pro.", en: "Professional cordless drill-driver from the RAIDER Pro range." },
      feats: { el: ["Σειρά Pro για επαγγελματική χρήση", "Ρύθμιση ροπής", "Εργονομική αντιολισθητική λαβή"], en: ["Pro range for professional use", "Adjustable torque", "Ergonomic non-slip grip"] },
      specs: [],
    },
    {
      id: "raider-pro-hammer-drill", brand: "raider", name: "RAIDER Pro Κρουστικό δραπανοκατσάβιδο Brushless", nameEn: "RAIDER Pro Brushless hammer drill", img: "assets/products/raider-pro-hammer-drill.jpg", photo: true,
      url: "https://www.raider.bg",
      cat: { el: "Εργαλεία μπαταρίας", en: "Cordless tools" },
      desc: { el: "Κρουστικό δραπανοκατσάβιδο μπαταρίας με κινητήρα brushless και βοηθητική λαβή.", en: "Cordless hammer drill-driver with brushless motor and side handle." },
      feats: { el: ["Κινητήρας brushless – περισσότερη δύναμη, μεγαλύτερη διάρκεια", "Κρουστική λειτουργία για τούβλο και μπετόν", "Βοηθητική πλαϊνή λαβή"], en: ["Brushless motor – more power, longer life", "Hammer mode for brick and concrete", "Auxiliary side handle"] },
      specs: [],
    },
    {
      id: "cat-dx21", brand: "cat", name: "CAT DX21 Περιστροφικό πιστολέτο μπαταρίας 18V", nameEn: "CAT DX21 18V Cordless rotary hammer", img: "assets/products/cat-dx21.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Εργαλεία μπαταρίας", en: "Cordless tools" },
      desc: { el: "Πιστολέτο SDS μπαταρίας 18V για τρυπήματα και ελαφριά καθαιρέσεις σε μπετόν και τοιχοποιία.", en: "18V cordless SDS rotary hammer for drilling and light chiselling in concrete and masonry." },
      feats: { el: ["Μπαταρία 18V Li-Ion (DX2 2Ah)", "Επιλογέας λειτουργιών", "Βοηθητική λαβή"], en: ["18V Li-Ion battery (DX2 2Ah)", "Mode selector", "Auxiliary handle"] },
      specs: [],
    },
    {
      id: "cat-dx27", brand: "cat", name: "CAT DX27 Περιστροφικό πιστολέτο", nameEn: "CAT DX27 Rotary hammer", img: "assets/products/cat-dx27.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Ηλεκτρικό πιστολέτο SDS για τρυπήματα και σκαψίματα σε μπετόν και τοιχοποιία.", en: "Corded SDS rotary hammer for drilling and chiselling in concrete and masonry." },
      feats: { el: ["Επιλογέας λειτουργιών", "Ρύθμιση στροφών", "Βοηθητική λαβή"], en: ["Mode selector", "Speed control", "Auxiliary handle"] },
      specs: [],
    },
    {
      id: "cat-dx2130", brand: "cat", name: "CAT DX2130 Περιστροφικό πιστολέτο", nameEn: "CAT DX2130 Rotary hammer", img: "assets/products/cat-dx2130.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Ηλεκτρικό περιστροφικό πιστολέτο SDS για τρυπήματα και σκαψίματα σε μπετόν, τούβλο και πέτρα.", en: "Corded SDS rotary hammer for drilling and chiselling in concrete, brick and stone." },
      feats: { el: ["Επιλογέας λειτουργιών: τρυπάνι, κρουστικό, σκαπτικό", "Βοηθητική λαβή με οδηγό βάθους", "Εργονομική λαβή με αντιολισθητική επένδυση"], en: ["Mode selector: drill, hammer drill, chisel", "Auxiliary handle with depth guide", "Ergonomic handle with non-slip grip"] },
      specs: [],
    },
    {
      id: "cat-dx2010", brand: "cat", name: "CAT DX2010 Κατεδαφιστικό πιστολέτο", nameEn: "CAT DX2010 Demolition hammer", img: "assets/products/cat-dx2010.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Ηλεκτρικό κατεδαφιστικό πιστολέτο για σκαψίματα, καθαιρέσεις και ξήλωμα πλακιδίων.", en: "Corded demolition hammer for chiselling, breaking and removing tiles." },
      feats: { el: ["Ισχυρή κρούση για σκάψιμο σε μπετόν και τοιχοποιία", "Βοηθητική λαβή για σταθερό κράτημα", "Στιβαρή κατασκευή για εργοτάξιο"], en: ["Powerful impact for chiselling concrete and masonry", "Auxiliary handle for a firm grip", "Rugged build for the job site"] },
      specs: [],
    },
    {
      id: "cat-dx15", brand: "cat", name: "CAT DX15 Κρουστικό δραπανοκατσάβιδο μπαταρίας", nameEn: "CAT DX15 Cordless hammer drill", img: "assets/products/cat-dx15.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Εργαλεία μπαταρίας", en: "Cordless tools" },
      desc: { el: "Κρουστικό δραπανοκατσάβιδο μπαταρίας για βίδωμα και τρυπήματα σε ξύλο, μέταλλο και τοιχοποιία.", en: "Cordless hammer drill-driver for screwing and drilling in wood, metal and masonry." },
      feats: { el: ["Διαθέσιμο με συμπαγή μπαταρία ή μπαταρία 18V DX2 2Ah", "Ρύθμιση ροπής", "Εργονομική λαβή"], en: ["Available with a compact battery or an 18V DX2 2Ah battery", "Adjustable torque", "Ergonomic grip"] },
      specs: [],
    },
    {
      id: "cat-dx35", brand: "cat", name: "CAT DX35 Γωνιακός τροχός", nameEn: "CAT DX35 Angle grinder", img: "assets/products/cat-dx35.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Γωνιακός τροχός με μακριά λαβή για κοπή και λείανση μετάλλων, πλακιδίων και πέτρας.", en: "Angle grinder with long handle for cutting and grinding metal, tiles and stone." },
      feats: { el: ["Μακριά εργονομική λαβή", "Προφυλακτήρας δίσκου", "Βοηθητική λαβή"], en: ["Long ergonomic handle", "Disc guard", "Auxiliary handle"] },
      specs: [],
    },
    {
      id: "cat-dx37", brand: "cat", name: "CAT DX37 Γωνιακός τροχός 750W", nameEn: "CAT DX37 750W Angle grinder", img: "assets/products/cat-dx37.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Γωνιακός τροχός 750W, ελαφρύς και εύχρηστος για κοπή και λείανση.", en: "750W angle grinder, light and easy to handle for cutting and grinding." },
      feats: { el: ["Ισχύς 750W", "Συμπαγής και ελαφρύς", "Βοηθητική λαβή και προφυλακτήρας"], en: ["750W power", "Compact and lightweight", "Auxiliary handle and guard"] },
      specs: [],
    },
    {
      id: "cat-dx3090", brand: "cat", name: "CAT DX3090 Γωνιακός τροχός", nameEn: "CAT DX3090 Angle grinder", img: "assets/products/cat-dx3090.jpg", photo: true,
      url: "https://www.cattools.eu",
      cat: { el: "Ηλεκτρικά εργαλεία", en: "Power tools" },
      desc: { el: "Γωνιακός τροχός για κοπή και λείανση μετάλλων και δομικών υλικών.", en: "Angle grinder for cutting and grinding metal and building materials." },
      feats: { el: ["Συμπαγής σχεδίαση", "Διακόπτης με ασφάλεια", "Βοηθητική λαβή και προφυλακτήρας"], en: ["Compact design", "Safety switch", "Auxiliary handle and guard"] },
      specs: [],
    },
  ],
};
