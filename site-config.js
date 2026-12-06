/*
  SITE CONFIG
  This is the one file to edit for routine updates.

  To rename the Substack briefing series across the whole site, change:
    seriesName, substackUrl

  To connect Formspree so the inquiry form submits directly on the page:
    1. Create a free form at https://formspree.io (recipient: your email)
    2. Paste the endpoint URL (e.g. "https://formspree.io/f/xyzabcde") into formspreeEndpoint below.

  To add a briefing, copy one block inside "briefings" and paste it at the TOP
  of the list (newest first). The first two briefings appear on the home page.

  To add a scenario brief, do the same inside "scenarios". Scenario briefs
  appear on the Scenarios page only.
*/
window.SITE_CONFIG = {
  // Written briefing series (rename here when ready)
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

  // Written analytical briefings (newest first)
  briefings: [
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

  // Published scenario briefs (newest first), shown on the Scenarios page.
  // Same fields as a briefing.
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
