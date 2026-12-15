import type { Bilingual, TimelineItem } from "./types";

/** Verified profile facts — sourced from published coverage (see docs/CONTENT-APPROVAL.md). */
export const profile = {
  name: { mr: "सौ. शर्मिला रोहित पिंपळोलकर (गायकवाड)", en: "Smt. Sharmila Rohit Pimplolkar (Gaikwad)" },
  shortName: { mr: "सौ. शर्मिला पिंपळोलकर", en: "Smt. Sharmila Pimplolkar" },
  designation: { mr: "महापौर, ठाणे महानगरपालिका", en: "Mayor, Thane Municipal Corporation" },
  party: { mr: "शिवसेना (शिंदे गट)", en: "Shiv Sena (Shinde faction)" },
  mayorNumber: { mr: "२३वे महापौर", en: "23rd Mayor" },
  womanMayorNumber: { mr: "पाचव्या महिला महापौर", en: "Fifth woman Mayor" },
  ward: { mr: "पॅनल २०ब, नौपाडा-कोपरी वॉर्ड (ठाणे पूर्व)", en: "Panel 20B, Naupada-Kopri ward (Thane East)" },
  electedOn: "2026-02-03",
  assumedOfficeOn: "2026-02-11",
  deputyMayor: { mr: "कृष्णा पाटील (भाजपा)", en: "Krishna Patil (BJP)" },
  commissioner: { mr: "सौरभ राव, भा.प्र.से.", en: "Saurabh Rao, IAS" },
  house: { mr: "१३१ सदस्यीय महानगरपालिका", en: "131-member corporation" },
  heroImage: "/images/photos/pudhari-oath.jpg",
  heroImageAlt: {
    mr: "महापौर कार्यालयात नमस्कार करताना महापौर शर्मिला पिंपळोलकर",
    en: "Mayor Sharmila Pimplolkar with folded hands at the Mayor's office",
  },
  heroImageCredit: { mr: "पुढारी (छायाचित्र: अनिषा शिंदे), ११ फेब्रुवारी २०२६", en: "Pudhari (Photo: Anisha Shinde), 11 February 2026" },
};

export const timeline: TimelineItem[] = [
  {
    date: "2026-02-02",
    dateLabel: { mr: "२ फेब्रुवारी २०२६", en: "2 February 2026" },
    title: { mr: "महापौरपदाचे नामांकन", en: "Nomination for Mayor" },
    text: {
      mr: "शिवसेनेने महिला नेतृत्वाला प्रोत्साहन देण्यासाठी आरक्षण नसतानाही महिलांना महापौरपदाची नामांकने देण्याचा निर्णय घेतला; ठाण्यासाठी शर्मिला पिंपळोलकर-गायकवाड यांचे नाव जाहीर.",
      en: "Shiv Sena decided to nominate women for mayoral posts despite no reservation, naming Sharmila Pimplolkar-Gaikwad for Thane.",
    },
  },
  {
    date: "2026-02-03",
    dateLabel: { mr: "३ फेब्रुवारी २०२६", en: "3 February 2026" },
    title: { mr: "२३व्या महापौर म्हणून बिनविरोध निवड", en: "Elected unopposed as 23rd Mayor" },
    text: {
      mr: "विशेष सर्वसाधारण सभेत बिनविरोध निवड; ठाण्याच्या इतिहासातील पाचव्या महिला महापौर. चार वर्षांची प्रशासकीय राजवट समाप्त.",
      en: "Elected unopposed at a special general body meeting, becoming the fifth woman Mayor in Thane's history and ending four years of administrative rule.",
    },
  },
  {
    date: "2026-02-11",
    dateLabel: { mr: "११ फेब्रुवारी २०२६", en: "11 February 2026" },
    title: { mr: "पदभार ग्रहण", en: "Assumed office" },
    text: {
      mr: "महापालिका मुख्यालयात उपमुख्यमंत्री एकनाथ शिंदे यांच्या उपस्थितीत पदभार स्वीकारला.",
      en: "Formally assumed charge at the civic headquarters in the presence of Deputy CM Eknath Shinde.",
    },
  },
  {
    date: "2026-02-14",
    dateLabel: { mr: "१४ फेब्रुवारी २०२६", en: "14 February 2026" },
    title: { mr: "पाणीटंची समीक्षा व डीप क्लीन ड्राइव्ह", en: "Water review and Deep Clean Drive" },
    text: {
      mr: "पहिली अधिकृत समीक्षा बैठक पाणीटंचीवर; त्याच आठवड्यात वार्ड क्र. १ मधून शहरव्यापी स्वच्छता मोहिमेला सुरुवात.",
      en: "Her first official review addressed water scarcity; the same week a citywide cleanliness drive began from Ward No. 1.",
    },
  },
  {
    date: "2026-02-21",
    dateLabel: { mr: "२१ फेब्रुवारी २०२६", en: "21 February 2026" },
    title: { mr: "‘रेबीजमुक्त ठाणे’ उद्घाटन", en: "Launch of Rabies-Free Thane" },
    text: {
      mr: "२५,००० भटक्या कुत्र्यांच्या लसीकरणाचे लक्ष्य असलेल्या शहरव्यापी मोहिमेचे उद्घाटन.",
      en: "Launch of the citywide drive targeting 25,000 stray dog vaccinations.",
    },
  },
  {
    date: "2026-04-08",
    dateLabel: { mr: "८ एप्रिल २०२६", en: "8 April 2026" },
    title: { mr: "आपत्कालीन व उपयुक्त वाहनांचे लोकार्पण", en: "Commissioning of emergency and utility vehicles" },
    text: {
      mr: "अग्निशमन, स्वच्छता व उद्यान विभागांसाठी अत्याधुनिक वाहनांचा ताफा लोकार्पित; पूर्व-मान्सून नाला सफाईला सुरुवात.",
      en: "A fleet of advanced vehicles commissioned for fire, sanitation and garden departments; pre-monsoon drain cleaning began.",
    },
  },
  {
    date: "2026-07-01",
    dateLabel: { mr: "१ जुलै २०२६", en: "1 July 2026" },
    title: { mr: "मान्सून सज्जता पाहणी", en: "Monsoon preparedness inspection" },
    text: {
      mr: "खोल भागांची पाहणी आणि २४x७ आपत्ती नियंत्रण कक्षाचे परीक्षण; वेळेत सुधारणा करण्याचे आदेश.",
      en: "Inspection of low-lying areas and the 24x7 control room, with orders for immediate corrective action.",
    },
  },
  {
    date: "2026-11-23",
    dateLabel: { mr: "२३ नोव्हेंबर २०२६", en: "23 November 2026" },
    title: { mr: "संविधान महोत्सव २०२६", en: "Samvidhan Mahotsav 2026" },
    text: {
      mr: "तीन दिवसांच्या संविधान महोत्सवाची संकल्पना; मुख्यालयात संविधान सेल्फी पॉइंटचे उद्घाटन.",
      en: "Conceptualised the three-day Constitution festival and inaugurated the Constitution Selfie Point at the headquarters.",
    },
  },
  {
    date: "2026-12-02",
    dateLabel: { mr: "२ डिसेंबर २०२६", en: "2 December 2026" },
    title: { mr: "दिव्यांग कल्याण समीक्षा बैठक", en: "Disability welfare review meeting" },
    text: {
      mr: "दिव्यांग कल्याण संस्थांसोबत उच्चस्तरीय बैठक; ‘दिव्यांग महोत्सव’ जाहीर.",
      en: "High-level meeting with disability welfare organisations; a Divyang Mahotsav was announced.",
    },
  },
  {
    date: "2026-12-10",
    dateLabel: { mr: "१० डिसेंबर २०२६", en: "10 December 2026" },
    title: { mr: "₹५० कोटींच्या रस्ता सुशोभीकरणासाठी मंजुरी", en: "₹50 crore approved for road beautification" },
    text: {
      mr: "कल्याण फाटा–शिलफाटा टप्प्यातील रस्त्यांच्या सुशोभीकरणासाठी राज्य सरकारने ₹५० कोटी मंजूर केले.",
      en: "The state government sanctioned ₹50 crore for beautifying roads along the Kalyan Phata–Shilphata stretch.",
    },
  },
];

export const tmcContact = {
  officeName: { mr: "महापौर कार्यालय, ठाणे महानगरपालिका", en: "Mayor's Office, Thane Municipal Corporation" },
  address: { mr: "महापालिका भवन, चांदनवाडी, पाचपाखाडी, ठाणे – ४००६०२, महाराष्ट्र", en: "Mahapalika Bhavan, Chandan Wadi, Pachpakhadi, Thane – 400602, Maharashtra" },
  addressLines: {
    mr: ["महापालिका भवन", "चांदनवाडी, पाचपाखाडी", "ठाणे – ४००६०२, महाराष्ट्र"],
    en: ["Mahapalika Bhavan", "Chandan Wadi, Pachpakhadi", "Thane – 400602, Maharashtra"],
  },
  helpline: "+91-22-25331590 / +91-22-25331211",
  disasterCell: "1800-222-108",
  transport: "1800-229901",
  waterBill: "022-25363580 (ext. 365/373)",
  website: "https://thanecity.gov.in/",
  officialX: "https://x.com/TMCaTweetAway",
  hours: {
    mr: "सोमवार ते शनिवार, सकाळी १०:०० ते संध्याकाळी ५:४५ (दुसरा व चौथा शनिवार व रविवारी सुट्टी)",
    en: "Monday to Saturday, 10:00 AM to 5:45 PM (holidays on 2nd and 4th Saturdays and all Sundays)",
  },
  // OpenStreetMap embed of Mahapalika Bhavan, Pachpakhadi, Thane — no API key required
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=72.9555%2C19.2135%2C72.9755%2C19.2275&layer=mapnik&marker=19.2205%2C72.9655",
  mapLink: "https://www.openstreetmap.org/?mlat=19.2205&mlon=72.9655#map=16/19.2205/72.9655",
};

/** TMC electoral wards (47 wards) — offered as a numbered list to avoid unverified names. */
export const wardOptions: Bilingual[] = Array.from({ length: 47 }, (_, i) => ({
  mr: `वार्ड क्र. ${String(i + 1).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)])}`,
  en: `Ward No. ${i + 1}`,
}));
wardOptions.push({ mr: "माझ्या वार्डची माहिती नाही", en: "I don't know my ward" });

export const navItems: { href: string; key: keyof import("../i18n/dictionaries").Dictionary["nav"] }[] = [
  { href: "", key: "home" },
  { href: "about", key: "about" },
  { href: "development-works", key: "works" },
  { href: "vision", key: "vision" },
  { href: "gallery", key: "gallery" },
  { href: "news", key: "news" },
  { href: "events", key: "events" },
  { href: "citizen-connect", key: "citizen" },
  { href: "contact", key: "contact" },
];

export type SocialPlatform = "facebook" | "instagram" | "x" | "youtube" | "whatsapp" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label: Bilingual;
}

/**
 * Social links shown in the footer. Only the Thane Municipal Corporation's official X account is
 * verified so far; add the Mayor's official accounts below once confirmed — icons appear automatically.
 */
export const socialLinks: SocialLink[] = [
  { platform: "facebook", url: "https://www.facebook.com/sharmilarohitpimpalolkar/", label: { mr: "फेसबुक", en: "Facebook" } },
  { platform: "instagram", url: "https://www.instagram.com/sharmila_rohit_pimpalolkar", label: { mr: "इन्स्टाग्राम", en: "Instagram" } },
  { platform: "x", url: tmcContact.officialX, label: { mr: "ठाणे महानगरपालिका (X / ट्विटर)", en: "Thane Municipal Corporation (X / Twitter)" } },
  // { platform: "youtube", url: "https://www.youtube.com/@…", label: { mr: "यूट्यूब", en: "YouTube" } },
  // { platform: "whatsapp", url: "https://wa.me/91…", label: { mr: "व्हॉट्सॲप", en: "WhatsApp" } },
];
