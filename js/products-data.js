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
  ],
};
