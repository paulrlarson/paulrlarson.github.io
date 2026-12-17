/*
  SITE CONFIG
  This is the one file to edit for routine updates.

  To rename the Substack series across the whole site, change:
    seriesName, substackUrl

  To connect Formspree so the inquiry form submits directly on the page:
    1. Create a free form at https://formspree.io (recipient: your email)
    2. Paste the endpoint URL (e.g. "https://formspree.io/f/xyzabcde") into formspreeEndpoint below.

  To add a Conflict Analysis (commentary), copy one block inside "analyses" and
  paste it at the TOP of the list (newest first). The first two appear on the
  home page.

  To add a Conflict Assessment (briefing), do the same inside "assessments".
  Assessments appear on the Conflict Assessment page. While the list is empty,
  that page hides its "Published Conflict Assessments" section.

  "scenarios" holds the earlier stand-alone scenario briefs. The Conflict
  Assessment now carries its own scenarios, so new scenario briefs are not added.
*/
window.SITE_CONFIG = {
  // Substack series (rename here when ready)
  seriesName: "Paul's Peace Park",
  substackUrl: "https://paulspeacepark.substack.com",

  // Profile links
  linkedinUrl: "https://www.linkedin.com/in/paulrlarson",

  // Link for "Reimagine Task Force" in the executive profile and focus areas.
  // Leave empty ("") to show the phrase as plain text.
  reimagineUrl: "https://www.mckinsey.com/industries/public-sector/our-insights/reimagining-us-federal-work-for-the-postpandemic-world",

  // Email is stored in two parts so simple scrapers do not find a full address.
  emailUser: "larson.paulrichard",
  emailDomain: "gmail.com",

  // Optional: paste a Formspree endpoint (for example "https://formspree.io/f/abcdwxyz")
  // to send inquiries from the form directly. Leave empty to use the email app + one-click copy fallback.
  formspreeEndpoint: "",

  // Conflict Analysis: commentary pieces (newest first). First two show on the home page.
  analyses: [
    {
      category: "Latin America · Armed Groups & Civilian Protection",
      title: "Colombia Offers Armed Groups Only Surrender, as Drone Attacks Rise",
      date: "Dec 2026",
      summary:
        "Why Colombia's all-out offensive after a week of drone attacks and the Padilla massacre offers armed groups only surrender and nothing for holding back, when the 1990 to 1991 submission policy tied less pressure to restraint, and why civilians pay where police and Army posts stand beside their homes.",
      substackUrl: "https://paulspeacepark.substack.com/p/colombia-offers-armed-groups-only"
    },
    {
      category: "Southeast Asia · Accountability & Unrest",
      title: "After Kendari, Who Gets Charged: The People Who Posted or the People Who Attacked?",
      date: "Dec 2026",
      summary:
        "Three days after a mob attacked a Papuan student dormitory in Kendari on December 1, the only arrests were of two people who posted on social media, and no suspect had been named for the attack. Which offense gets charged next will show whether Indonesia repeats the 2019 pattern, when crowd members drew lighter sentences than Papuan students charged with treason.",
      substackUrl: "https://paulspeacepark.substack.com/p/after-kendari-who-gets-charged-the"
    },
    {
      category: "Middle East · Security & Disarmament",
      title: "Israel Holds the Gate on Gaza's New Force, and Nothing Yet Gives Hamas a Guarantee to Disarm",
      date: "Dec 2026",
      summary:
        "Why Israel's November 29 approval of a pilot for the international force in Gaza, with each entry needing sign-off from three Israeli ministers, leaves Hamas's disarmament likely to stay stuck while no one promises safety to fighters who give up their weapons.",
      substackUrl: "https://paulspeacepark.substack.com/p/israel-holds-the-gate-on-gazas-new"
    },
    {
      category: "Middle East · Federalism & Oil Bargaining",
      title: "Iraq Demanded Kurdish Oil and Borders. Will Baghdad Share Control?",
      date: "Nov 2026",
      summary:
        "Why Baghdad's November 24 order to take over the Kurdistan Region's border crossings and oil exports, which named no handover deadline or penalty, is likely an opening bargaining position before the interim oil-export agreements expire in January 2027.",
      substackUrl: "https://paulspeacepark.substack.com/p/iraq-demanded-kurdish-oil-and-borders"
    },
    {
      category: "Middle East · Armed Groups & State Authority",
      title: "An Oil Scandal Brought Iraqi Troops Into Jurf al-Sakhar. The Armed Group There Kept Its Weapons.",
      date: "Nov 2026",
      summary:
        "How an oil scandal let Iraq's prime minister move government forces into Jurf al-Sakhar under a deal that moved three government-funded brigades of Kataib Hezbollah but, as reported, left the group's other weapons unsettled.",
      substackUrl: "https://paulspeacepark.substack.com/p/an-oil-scandal-brought-iraqi-troops"
    },
    {
      category: "South Asia · Security & Illicit Economies",
      title: "The Gold Economy Behind Pakistan's Taliban Dilemma",
      date: "Nov 2026",
      summary:
        "Why Pakistan's demand for a written Taliban guarantee after the Kohat gold-mine police ambush runs into structural limits of verification, local resource capture, and cross-border enforcement.",
      substackUrl: "https://paulspeacepark.substack.com/p/the-gold-economy-behind-the-kohat"
    }
  ],

  // Conflict Assessment: briefings (newest first), shown on the Conflict Assessment page.
  // Same fields as an analysis.
  assessments: [
    {
      category: "Latin America · Armed Groups & Civilian Protection",
      title: "Conflict Assessment: Colombia's week of attacks, and what could follow by June 2027",
      date: "Dec 2026",
      summary:
        "From December 9 to 15, 2026, drones and gunmen struck from Pasto to Padilla and Inzá, killing at least 13 people at a party and wounding 63 at a town fair. Five plausible scenarios through June 16, 2027, what each means for Colombian authorities, communities, hospitals, foreign governments, and companies, and where negotiations could open.",
      substackUrl: "https://paulspeacepark.substack.com/p/conflict-assessment-colombias-week"
    }
  ],

  // Earlier stand-alone scenario briefs (newest first), listed on the Conflict
  // Assessment page under "Earlier Scenario Briefs". Same fields as an analysis.
  scenarios: [
    {
      category: "Southeast Asia · Accountability & Policing",
      title: "Scenario brief: who answers for the Kendari dormitory attack by March 4, 2027?",
      date: "Dec 2026",
      summary:
        "By March 4, 2027, who will Indonesia have charged or disciplined over the attack on the Papuan student dormitory in Kendari and the police response? Four plausible scenarios, from speech charges only to charges for attackers and discipline for police, and what each means for the plans of the Indonesian government, foreign governments, companies, peace efforts and Papuans living outside Papua.",
      substackUrl: "https://paulspeacepark.substack.com/p/scenario-brief-who-answers-for-the"
    },
    {
      category: "Middle East · Security & Ceasefire",
      title: "Scenario brief: who holds security in Gaza after March 1, 2027",
      date: "Dec 2026",
      summary:
        "Once March 1, 2027 has passed, who will hold ground west of the Yellow Line, will foreign troops be stationed inside Gaza, and who will hold Hamas's weapons? The likeliest outcome is that today's division of Gaza is still in place.",
      substackUrl: "https://paulspeacepark.substack.com/p/scenario-brief-who-holds-security"
    },
    {
      category: "Middle East · Oil Exports & Border Control",
      title: "Scenario brief: Kurdistan Region oil exports and border crossings after January 31, 2027",
      date: "Nov 2026",
      summary:
        "After the interim oil-export agreements expire on January 31, 2027, what operational arrangement will govern Kurdistan Region crude-oil exports and the Kurdistan Region's recognized border crossings?",
      substackUrl: "https://paulspeacepark.substack.com/p/scenario-brief-kurdistan-region-oil"
    }
  ]
};
