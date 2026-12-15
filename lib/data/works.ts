import type { Work } from "./types";

export const works: Work[] = [
  {
    id: "deep-clean-drive",
    slug: "deep-clean-drive",
    title: { mr: "डीप क्लीन ड्राइव्ह — वार्डस्तरावरील स्वच्छता मोहीम", en: "Deep Clean Drive — Ward-level cleanliness campaign" },
    summary: {
      mr: "वार्ड क्र. १ मधून सुरू झालेली मोहीम. स्वच्छता कर्मचाऱ्यांसह नागरिकांचा सहभाग, अंतर्गत रस्त्यांची धुणावळ आणि कचऱ्याची व्यवस्थापित उडवणूक यावर भर. हे मॉडेल इतर वार्डांतही राबविण्याचे आवाहन महापौरांनी केले.",
      en: "A large-scale drive started in Ward No. 1 with sanitation workers and citizens joining to clear debris and wash internal roads. The Mayor called for the model to be replicated across the city's wards.",
    },
    role: {
      mr: "महापौरांनी मोहिमेला सुरुवात केली, स्वच्छता प्रतिज्ञा घेतली आणि नेतृत्व दिले. अंमलबाजावणी ठाणे महानगरपालिकेच्या स्वच्छता विभागाने केली.",
      en: "The Mayor spearheaded and launched the drive and administered the cleanliness oath; execution was by the TMC sanitation department.",
    },
    status: "ongoing",
    date: "2026-02-14",
    location: {
      mr: "वार्ड क्र. १ — आनंदनगर, कावेसर, कसारवडवली, ओवळा (माजीवडा-मानपाडा वार्ड समिती)",
      en: "Ward No. 1 — Anandnagar, Kavesar, Kasarvadavli and Ovala (Majiwada-Manpada Ward Committee)",
    },
    image: "/images/photos/clean-drive.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर स्वच्छता मोहिमेत अग्निशमन सेवेच्या पुतळ्यावर पाणी फिरवताना",
      en: "Mayor Sharmila Pimplolkar sprays water on a firefighters' monument during the cleanliness drive",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "सुमारे २०० स्वच्छता कर्मचारी, एक हाय-प्रेशर जेटिंग मशीन, दोन सी&डी वाहने, दोन आरसी कॉम्पॅक्टर आणि चार घंटागाड्यांचा समावेश.", en: "Around 200 sanitation workers, one high-pressure jetting machine, two C&D waste vehicles, two RC compactors and four garbage vans were deployed." },
      { mr: "रस्ते धुण्यासाठी शुद्ध पिण्याच्या पाण्याऐवजी उपचारित एसटीपी पाण्याचा वापर.", en: "Treated STP water was used to wash roads instead of fresh drinking water." },
      { mr: "नागरिकांनी स्वच्छता कर्मचाऱ्यांसोबत ढीग काढण्यात आणि रस्ते झाडण्यात सहभाग.", en: "Citizens joined sanitation workers in clearing debris and sweeping internal roads." },
      { mr: "“ही फक्त सरकारी कार्यक्रम नाही; जनचळवळ आहे” — महापौरांचे वक्तव्य.", en: "“This is not just a government program; it is a people's movement” — the Mayor." },
    ],
    sources: [
      {
        label: "Free Press Journal, 14 Feb 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-mayor-sharmila-pimpolkar-leads-comprehensive-cleanliness-drive-in-ward-no-1-to-boost-citywide-hygiene",
      },
    ],
    category: "sanitation",
  },
  {
    id: "rabies-free-thane",
    slug: "rabies-free-thane",
    title: { mr: "रेबीजमुक्त ठाणे — शहरभर भटक्या कुत्र्यांचे लसीकरण", en: "Rabies-Free Thane — citywide stray dog vaccination drive" },
    summary: {
      mr: "महानगरपालिका मुख्यालयात ‘रेबीजमुक्त ठाणे’ उपक्रमाचे उद्घाटन. एका महिन्यात २५,००० भटक्या कुत्र्यांना लसीकरणाचे लक्ष्य; पहिल्या सात दिवसांत ५,०००. लसीकरण झालेल्या कुत्र्यांना नारिंगी रिफ्लेक्टर पट्टे.",
      en: "The ‘Rabies-Free Thane’ initiative was launched at the civic headquarters, targeting 25,000 stray dog vaccinations within a month — 5,000 in the first seven days — with orange reflector collars for vaccinated dogs.",
    },
    role: {
      mr: "महापौरांनी उपक्रमाचे उद्घाटन केले. तांत्रिक नेतृत्व मुख्य वैद्यकीय आरोग्य अधिकारी डॉ. प्रसाद पाटील व पशुवैद्यकीय अधिकारी डॉ. क्षमा शिरोडकर यांच्याकडे.",
      en: "The Mayor inaugurated the drive; technical leadership rests with the Chief Medical Health Officer and the Veterinary Officer.",
    },
    status: "ongoing",
    date: "2026-02-21",
    location: { mr: "ठाणे महानगरपालिका मुख्यालय", en: "Thane Municipal Corporation headquarters" },
    image: "/images/photos/rabies-launch.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर ‘रेबीजमुक्त ठाणे’ मोहिमेच्या प्रसिद्धीपत्रकासह लसीकरण पथकांसोबत",
      en: "Mayor Sharmila Pimplolkar with the vaccination task force at the launch of the Rabies-Free Thane drive",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "५० सदस्यीय विशेष कार्यपथक; पहिल्या सात दिवसांत ५,००० आणि एका महिन्यात २५,००० लसीकरणांचे लक्ष्य.", en: "A 50-member task force, with targets of 5,000 vaccinations in the first seven days and 25,000 within a month." },
      { mr: "लसीकरण झालेल्या कुत्र्यांना चमकदार नारिंगी रिफ्लेक्टर पट्टे — ओळख आणि रात्री अपघात टाळण्यासाठी.", en: "High-visibility orange reflector collars for identification and night-time accident prevention." },
      { mr: "प्राणी कल्याण संस्थांसोबत भागीदारी करून मोहिमेचा विस्तार करण्याचा बेत.", en: "Plans to expand the drive through partnerships with animal welfare organisations." },
    ],
    sources: [
      {
        label: "Free Press Journal, 21 Feb 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-mayor-sharmila-pimplolkar-launches-rabies-free-thane-drive-to-vaccinate-25000-stray-dogs",
      },
    ],
    category: "health",
  },
  {
    id: "water-scarcity-review",
    slug: "water-scarcity-review",
    title: { mr: "पाणीटंचीवर पहिली समीक्षा बैठक", en: "First review meeting on water scarcity" },
    summary: {
      mr: "पदभार स्वीकारल्यानंतरची पहिली अधिकृत बैठक शहराच्या पाणीटंचीच्या प्रश्नावर. बीएमसीकडून अतिरिक्त ५० एमएलडी मागणी (५ एमएलडी मंजूर), कलवा-मुंब्रा-दिव्यातील वारंवारता सुधारण्याच्या सूचना आणि टँकर माफियावर कारवाईची मागणी.",
      en: "Her first official meeting after taking office addressed the city's water shortage: a pending request for 50 MLD additional supply from the BMC (5 MLD sanctioned), directions for Kalwa, Mumbra and Diva, and a crackdown on illegal water tankers.",
    },
    role: {
      mr: "महापौरांनी बैठकीचे अध्यक्षपण केले आणि पाणीपुरवठा विभागाला दिशादेखावणी दिली.",
      en: "The Mayor chaired the meeting and issued directions to the Water Supply Department.",
    },
    status: "ongoing",
    date: "2026-02-14",
    dateLabel: { mr: "फेब्रुवारी २०२६", en: "February 2026" },
    location: { mr: "ठाणे महानगरपालिका मुख्यालय", en: "Thane Municipal Corporation headquarters" },
    image: "/images/photos/water-review.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर पाणीपुरवठा समीक्षा बैठकीचे अध्यक्षपण करताना",
      en: "Mayor Sharmila Pimplolkar chairing the water supply review meeting",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "बीएमसीकडून ५० एमएलडी अतिरिक्त मागणीपैकी ५ एमएलडी मंजूर; उर्वरित कोट्यासाठी १६ फेब्रुवारीला उच्चस्तरीय बैठक.", en: "Of the 50 MLD requested from the BMC, 5 MLD was sanctioned; a high-level meeting was scheduled for 16 February." },
      { mr: "कलवा, मुंब्रा आणि दिवा — ८–१० दिवसांतून एकदा पाणी मिळणाऱ्या भागांत पंप हाऊस व पाण्याची टाकी तातडीने सुरू करण्याचे निर्देश.", en: "Directions to operationalise pump houses and tanks in Kalwa, Mumbra and Diva, where supply came once every 8–10 days." },
      { mr: "मोफत टँकर सेवेचा रोजचा आढावा आणि अवैध टँकर व्यवस्था बंद करण्याचे आदेश.", en: "A daily report on free tanker services and action against unauthorised tanker networks." },
      { mr: "उन्हाळ्यापूर्वी वितरण लाईन दुरुस्ती व नवीन बोअरवेल्सचा वेगवान समावेश.", en: "Repairs to distribution lines and new borewells ahead of the summer peak." },
    ],
    sources: [
      {
        label: "Free Press Journal, 14 Feb 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-mayor-sharmila-pimpalkars-first-act-declares-war-on-water-scarcity-takes-on-tanker-mafia",
      },
    ],
    category: "water",
  },
  {
    id: "monsoon-preparedness",
    slug: "monsoon-preparedness",
    title: { mr: "मान्सून सज्जता — नाला सफाई, पाणी साठा नियंत्रण आणि २४x७ सज्जता", en: "Monsoon preparedness — drain cleaning, waterlogging control and 24x7 vigilance" },
    summary: {
      mr: "एप्रिलमध्ये मुंब्रा वॉर्ड क्र. ३२ मधून पूर्व-मान्सून नाला सफाई सुरू; महापौरांनी मे अखेरपर्यंत सर्व मोठ्या नाल्यांची गाळ काढणे पूर्ण करण्याचे निर्देश दिले. १ जुलै रोजी खोल भागांतील पाहणी व २४x७ आपत्ती नियंत्रण कक्षाचे परीक्षण.",
      en: "Pre-monsoon drain desilting began in April from Ward No. 32 in Mumbra, with the Mayor directing completion by May-end; on 1 July she inspected low-lying hotspots and the 24x7 disaster control room.",
    },
    role: {
      mr: "महापौरांनी सफाई कामाला वेळेत पूर्ण करण्याचे निर्देश दिले आणि पाहणीदरम्यान तातडीच्या सूचना दिल्या (जसे की चिखलवाडीतील बिघडलेले पंप बदलणे).",
      en: "The Mayor directed timely completion of desilting and, during the inspection, ordered immediate fixes such as replacing a malfunctioning pump at Chikhalwadi.",
    },
    status: "ongoing",
    date: "2026-07-01",
    location: {
      mr: "पेढ्या मारुती, मासुंडा तलाव, वंदना एसटी डेपो, चिखलवाडी, भानजेवाडी; मुंब्रा (वॉर्ड क्र. ३२)",
      en: "Pedhya Maruti, Masunda Lake, Vandana ST Depot, Chikhalwadi, Bhanjewadi; Mumbra (Ward No. 32)",
    },
    image: "/images/photos/monsoon-inspection.jpg",
    imageAlt: {
      mr: "पावसाळी पाहणीदरम्यान पाण्यात उभे असलेले महापौर शर्मिला पिंपळोलकर आणि अधिकारी",
      en: "Mayor Sharmila Pimplolkar and officials standing in waterlogged water during a monsoon inspection",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "५ ते ३२ एचपी क्षमतेचे उच्च क्षमता डीवाटरिंग पंप धोकाग्रस्त ठिकाणी तैनात.", en: "High-capacity dewatering pumps from 5 HP to 32 HP deployed at vulnerable spots." },
      { mr: "वारंवार गाळ काढणे, आयएमडी हवामान इशारे आणि भरती वेळांशी समन्वय साधण्याचे निर्देश.", en: "Recurrent desilting of stormwater drains and coordination with IMD warnings and high-tide schedules." },
      { mr: "२४x७ आपत्ती नियंत्रण कक्षात नागरिकांच्या तक्रारी नोंदवून त्यांचा निकाल तपासण्याचे आदेश.", en: "Orders for the 24x7 control room to track every citizen distress call through to resolution." },
      { mr: "एप्रिल २०२६: मुंब्रा वॉर्ड क्र. ३२ मधील अमृत नगर नाल्यापासून सफाई सुरू; मे अखेरपर्यंत पूर्णत्वाचे लक्ष्य.", en: "April 2026: desilting began from the Amrit Nagar drain in Ward No. 32, Mumbra, with a May-end target." },
    ],
    sources: [
      {
        label: "Free Press Journal, 1 Jul 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-mayor-sharmila-pimpalkar-tracks-monsoon-preparedness-orders-247-vigilance-in-low-lying-areas",
      },
      { label: "ThePrint / PTI, 11 Apr 2026", url: "https://theprint.in/india/thane-civic-body-begins-pre-monsoon-drain-cleaning-drive/2902304/" },
    ],
    category: "monsoon",
  },
  {
    id: "divyang-welfare-review",
    slug: "divyang-welfare-review",
    title: { mr: "दिव्यांग कल्याण — संस्थांसोबत उच्चस्तरीय समीक्षा बैठक", en: "Disability welfare — high-level review with welfare organisations" },
    summary: {
      mr: "३ डिसेंबर २०२६ रोजी महापौरांच्या अध्यक्षतेखाली दिव्यांग कल्याण संस्थांसोबत समीक्षा बैठक. आर्थिक मदत वाढवणे, नोकरीत आरक्षण, टप्पल वाटपे, घरकुल व डिजिटल सेवा यांवर चर्चा; ‘दिव्यांग महोत्सव’ जाहीर.",
      en: "A review meeting with disability welfare organisations on 2 December 2026, chaired by the Mayor, discussed financial assistance, job reservations, stall allotments, housing and digital services, and announced a Divyang Mahotsav.",
    },
    role: {
      mr: "महापौरांनी बैठकीचे अध्यक्षपण केले आणि संबंधित विभागांना सर्वे व प्रस्ताव तयार करण्याचे निर्देश दिले. निर्णय नियम व अर्थसंकल्पाच्या चौकटीत होणार आहेत.",
      en: "The Mayor chaired the meeting and directed departments to conduct surveys and draft proposals; decisions follow municipal rules and budget provisions.",
    },
    status: "announced",
    date: "2026-12-02",
    location: { mr: "ठाणे महानगरपालिका मुख्यालय", en: "Thane Municipal Corporation headquarters" },
    image: "/images/photos/divyang-review.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर दिव्यांग कल्याण संस्थांसोबत समीक्षा बैठकीचे नेतृत्व करताना",
      en: "Mayor Sharmila Pimplolkar chairing the review meeting with disability welfare organisations",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल (फाइल छायाचित्र)", en: "Free Press Journal (file photo)" },
    keyPoints: [
      { mr: "वार्षिक ₹१२,००० आर्थिक मदत वाढवण्याची मागणी — लाभार्थी सर्वे व अर्थसंकल्पाच्या आधारे प्रस्ताव तयार करण्याचे निर्देश.", en: "A demand to raise the annual ₹12,000 assistance; departments were directed to survey beneficiaries and assess budget availability before proposing a hike." },
      { mr: "राज्य नियमांनुसार ४% नोकरी आरक्षण राबवणे आणि २०१८ पासून प्रलंबित टप्पल वाटपाची प्रक्रिया मार्च २०२७ पर्यंत पूर्ण करण्याचे लक्ष्य.", en: "Implementation of the 4% job reservation and a target of completing stall allotments pending since 2018 by March 2027." },
      { mr: "प्रधानमंत्री आवास योजनेअंतर्गत ५% आरक्षण व दुकान वाटपाच्या पारदर्शक पद्धतीची मागणी — मार्गदर्शक तत्त्वांचे पुनरावलोकन.", en: "Requests for 5% housing reservation under PMAY and transparent shop allotment; departments to review guidelines." },
      { mr: "आंतरराष्ट्रीय दिव्यांग दिनानिमित्त स्पर्धा, सांस्कृतिक कार्यक्रम व पुरस्कारांसह ‘दिव्यांग महोत्सव’ आयोजित करण्याची घोषणा.", en: "Announcement of a Divyang Mahotsav with competitions, cultural programmes and awards." },
    ],
    sources: [
      {
        label: "Free Press Journal, 2 Dec 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-municipal-corporation-committed-to-holistic-development-of-persons-with-disabilities-mayor-sharmila-pimpalolkar",
      },
    ],
    category: "disability",
  },
  {
    id: "emergency-utility-vehicles",
    slug: "emergency-utility-vehicles",
    title: { mr: "अग्निशमन व उपयुक्त वाहनांचे लोकार्पण", en: "Commissioning of advanced emergency and utility vehicles" },
    summary: {
      mr: "८ एप्रिल २०२६ रोजी अग्निशमन, घनकचरा व्यवस्थापन व उद्यान विभागांसाठी विशेष वाहनांचा ताफा लोकार्पित. ३५ मीटरपर्यंत पोहोचणारे मल्टी-आर्टिक्युलेटिंग वॉटर टॉवर, यांत्रिक रोड स्वीपर आणि हायड्रॉलिक एरियल लिफ्ट्सचा समावेश.",
      en: "On 8 April 2026 a fleet of specialised vehicles was commissioned for the Fire, Solid Waste Management and Garden departments, including multi-articulating water towers reaching 35 metres, mechanical road sweepers and hydraulic aerial lifts.",
    },
    role: {
      mr: "महापौरांनी उपमहापौर कृष्णा पाटील यांच्या उपस्थितीत वाहनांचे लोकार्पण केले. खरेदी व वापर संबंधित विभागांच्या अखत्यारीत.",
      en: "The Mayor commissioned the vehicles in the presence of the Deputy Mayor; procurement and operation rest with the departments.",
    },
    status: "completed",
    date: "2026-04-08",
    location: { mr: "ठाणे महानगरपालिका मुख्यालय", en: "Thane Municipal Corporation headquarters" },
    image: "/images/photos/vehicles.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर लोकार्पित ‘मल्टी आर्टिक्युलेटिंग वॉटर टॉवर’ अग्निशमन वाहनासमोर",
      en: "Mayor Sharmila Pimplolkar in front of the commissioned Multi Articulating Water Tower fire vehicle",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "अग्निशमन विभाग: ४,००० लिटर क्षमता व ३५ मीटर उंचीपर्यंत पोहोचणारी पूर्णपणे स्वयंचलित मल्टी-आर्टिक्युलेटिंग वॉटर टॉवर वाहने.", en: "Fire Department: fully automated multi-articulating water towers with 4,000-litre capacity and 35-metre reach for high-rise fires." },
      { mr: "घनकचरा व्यवस्थापन: चार यांत्रिक रोड स्वीपर — धूळमुक्त वातावरण आणि मुख्य रस्त्यांवर मॅन्युअल स्वच्छतेवरील अवलंबन कमी करण्यासाठी.", en: "Solid waste management: four mechanical road sweepers for dust-free roads and reduced manual cleaning." },
      { mr: "उद्यान विभाग: बोलेरोवर बसवलेल्या पाच हायड्रॉलिक एरियल लिफ्ट (१० मीटर) — पावसाळ्यापूर्वी धोकादायक फांद्या छाटण्यासाठी.", en: "Garden Department: five hydraulic aerial lifts on Bolero pickups (10 m) for safe pre-monsoon tree trimming." },
    ],
    sources: [
      {
        label: "Free Press Journal, 9 Apr 2026",
        url: "https://www.freepressjournal.in/mumbai/thane-municipal-corporation-beefs-up-infrastructure-mayor-sharmila-pimpolkar-commissions-advanced-emergency-and-utility-vehicles",
      },
    ],
    category: "infrastructure",
  },
  {
    id: "kalyan-phata-shilphata-roads",
    slug: "kalyan-phata-shilphata-roads",
    title: { mr: "कल्याण फाटा–शिलफाटा रस्त्यांचे ₹५० कोटींचे सुशोभीकरण", en: "₹50 crore road beautification — Kalyan Phata to Shilphata" },
    summary: {
      mr: "महाराष्ट्र शासनाने कल्याण फाटा ते शिलफाटा टप्प्यातील प्रमुख रस्त्यांच्या सुशोभीकरणासाठी ₹५० कोटी मंजूर केले. दिवा-मुंब्रा भागात ९३२ अनधिकृत गोडाउने/दुकाने व ८२ ठेले हटवून ९.४ किमी रस्ते मोकळे करण्यात आले.",
      en: "The Maharashtra government sanctioned ₹50 crore to beautify major roads along the Kalyan Phata–Shilphata stretch. In the Diva-Mumbra area, 932 unauthorised warehouses and shops and 82 handcarts were cleared, freeing 9.4 km of roads.",
    },
    role: {
      mr: "महापौरांनी पत्रकारांना ही माहिती दिली. निधी महाराष्ट्र शासनाने मंजूर केला असून अतिक्रमण हटाव महापालिकेच्या चालू मोहिमेचा भाग आहे.",
      en: "The Mayor shared the information with reporters; the sanction is by the Government of Maharashtra and the encroachment removal is part of the TMC's ongoing drive.",
    },
    status: "approved",
    date: "2026-12-10",
    location: {
      mr: "कल्याण फाटा–देसाई खाडी पूल, वाय जंक्शन–शिलफाटा रोड, दिवा-शिल रोड, शिलफाटा-माहापे रोड",
      en: "Kalyan Phata–Desai Creek Bridge, Y Junction–Shilphata Road, Diva-Shil Road, Shilphata-Mahape Road",
    },
    image: "/images/photos/vehicles.jpg",
    imageAlt: {
      mr: "महापौर शर्मिला पिंपळोलकर महापालिका मुख्यालयाबाहेर अधिकाऱ्यांसोबत",
      en: "Mayor Sharmila Pimplolkar with officials outside the civic headquarters",
    },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    keyPoints: [
      { mr: "महाराष्ट्र शासनाकडून ₹५० कोटींचा निधी मंजूर — सुशोभीकरणाची कामे नियोजनाच्या टप्प्यावर.", en: "Rs 50 crore sanctioned by the state government; beautification works are at the planning stage." },
      { mr: "दिवा-मुंब्रा भागातील ९३२ अनधिकृत गोडाउने/दुकाने व ८२ ठेले हटवले — ९.४ किमी रस्ते मोकळे.", en: "932 unauthorised warehouses and shops and 82 handcarts cleared in Diva-Mumbra, freeing 9.4 km of roads." },
      { mr: "वर्दळी कमी करण्यासाठी अतिक्रमणविरोधी मोहीम सुरू राहणार.", en: "The anti-encroachment drive will continue to ease traffic bottlenecks." },
    ],
    sources: [
      { label: "ThePrint / PTI, 10 Dec 2026", url: "https://theprint.in/india/rs-50-crore-approved-for-beautification-of-roads-along-kalyan-phata-shilphata-stretch/3123126/" },
    ],
    category: "roads",
  },
];

export const worksById = Object.fromEntries(works.map((w) => [w.id, w]));
