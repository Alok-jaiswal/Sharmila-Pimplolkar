import type { VisionArea } from "./types";

export const visionAreas: VisionArea[] = [
  {
    id: "smart-sustainable",
    title: { mr: "स्मार्ट व शाश्वत ठाणे", en: "Smart and Sustainable Thane" },
    text: {
      mr: "तंत्रज्ञानाधारित नागरी सेवा, डिजिटल तक्रार व्यवस्था आणि ऊर्जाक्षमतेसह शहराचा शाश्वत विकास.",
      en: "Technology-enabled civic services, digital grievance systems and energy-efficient, sustainable urban growth.",
    },
    points: [
      { mr: "नागरी सेवांचे डिजिटलीकरण", en: "Digitisation of civic services" },
      { mr: "हिरव्या इमारती व सौर ऊर्जेला प्रोत्साहन", en: "Green buildings and solar energy" },
      { mr: "डेटाधारित शहर नियोजन", en: "Data-driven city planning" },
    ],
    image: "/images/photos/upvan-lake.jpg",
    imageAlt: { mr: "उपवन तलाबापासून दिसणारे ठाणे शहर", en: "Thane city seen from Upvan Lake" },
    imageCredit: { mr: "विकिमीडिया कॉमन्स (CC0)", en: "Wikimedia Commons (CC0)" },
    icon: "smart",
  },
  {
    id: "roads-transport",
    title: { mr: "उत्तम रस्ते व परिवहन", en: "Better Roads and Transportation" },
    text: {
      mr: "वर्दळ कमी करणारे रस्ते, सुरक्षित विहारपथ आणि सुधारित सार्वजनिक परिवहनाशी जोडणी.",
      en: "Congestion-free roads, safe footpaths and better connections to public transport.",
    },
    points: [
      { mr: "प्रमुख रस्त्यांचे सुशोभीकरण व दुरुस्ती", en: "Beautification and repair of major roads" },
      { mr: "अतिक्रमणमुक्त रस्ते व वर्दळ नियंत्रण", en: "Encroachment-free roads and traffic management" },
      { mr: "पादचारी सुरक्षा", en: "Pedestrian safety" },
    ],
    icon: "roads",
  },
  {
    id: "clean-environment",
    title: { mr: "स्वच्छ व निरोगी पर्यावरण", en: "Clean and Healthy Environment" },
    text: {
      mr: "वार्डस्तरावर डीप क्लिन मॉडेल, घनकचरा व्यवस्थापन आणि धूळमुक्त रस्ते यांसाठी यांत्रिक स्वच्छता.",
      en: "The ward-level Deep Clean model, scientific waste management and mechanical cleaning for dust-free roads.",
    },
    points: [
      { mr: "सर्व वार्डांत डीप क्लीन ड्राइव्ह", en: "Deep Clean Drive across all wards" },
      { mr: "यांत्रिक रोड स्वीपर", en: "Mechanical road sweepers" },
      { mr: "नागरिक सहभाग व स्वच्छता शपथ", en: "Citizen participation and cleanliness pledge" },
    ],
    image: "/images/photos/clean-drive.jpg",
    imageAlt: { mr: "स्वच्छता मोहिमेत महापौर", en: "The Mayor during the cleanliness drive" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "clean",
  },
  {
    id: "women-safety",
    title: { mr: "महिला सुरक्षा व सक्षमीकरण", en: "Women's Safety and Empowerment" },
    text: {
      mr: "सार्वजनिक ठिकाणी सुरक्षितता, महिलांच्या आर्थिक स्वातंत्र्याला पाठिंबा आणि नेतृत्वात वाढता सहभाग.",
      en: "Safety in public spaces, support for women's economic independence and growing participation in leadership.",
    },
    points: [
      { mr: "महिलांसाठी सुरक्षित सार्वजनिक स्थळे", en: "Safe public spaces for women" },
      { mr: "महिला कर्मचाऱ्यांसाठी सक्षमीकरण उपक्रम", en: "Empowerment programmes for women employees" },
      { mr: "नेतृत्वात महिलांचे प्रमाण वाढवणे", en: "Increasing women's representation in leadership" },
    ],
    image: "/images/photos/womens-day.jpg",
    imageAlt: { mr: "महिला दिन स्पर्धेत महापौर", en: "The Mayor at the Women's Day competition" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "women",
  },
  {
    id: "education",
    title: { mr: "गुणवत्ता शिक्षण", en: "Quality Education" },
    text: {
      mr: "महापालिकेच्या शाळांचे आधुनिकीकरण, विद्यार्थ्यांसाठी संविधान जागृती आणि सर्वांगीण शिक्षणाला प्रोत्साहन.",
      en: "Modernising municipal schools, constitutional awareness among students and encouragement of well-rounded education.",
    },
    points: [
      { mr: "महापालिका शाळांचे आधुनिकीकरण", en: "Upgrading municipal schools" },
      { mr: "विद्यार्थ्यांसाठी स्पर्धा व सांस्कृतिक कार्यक्रम", en: "Competitions and cultural programmes for students" },
      { mr: "संविधान मूल्यांचे शिक्षण", en: "Education in constitutional values" },
    ],
    icon: "education",
  },
  {
    id: "healthcare",
    title: { mr: "उत्तम आरोग्यसेवा", en: "Better Healthcare" },
    text: {
      mr: "महापालिका रुग्णालये व आरोग्य केंद्रे मजबूत करणे, प्राणीजन्य रोग रोखणे आणि सार्वजनिक आरोग्यावर भर.",
      en: "Strengthening municipal hospitals and health centres, preventing zoonotic diseases and a focus on public health.",
    },
    points: [
      { mr: "रेबीजमुक्त ठाणे मोहीम", en: "Rabies-Free Thane drive" },
      { mr: "आरोग्य केंद्रांचे सुधारण", en: "Upgrading health centres" },
      { mr: "प्राणी कल्याण व सार्वजनिक सुरक्षा", en: "Animal welfare and public safety" },
    ],
    image: "/images/photos/rabies-launch.jpg",
    imageAlt: { mr: "‘रेबीजमुक्त ठाणे’ उद्घाटन", en: "Launch of the Rabies-Free Thane drive" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "health",
  },
  {
    id: "water",
    title: { mr: "सुधारित पाणीपुरवठा", en: "Improved Water Supply" },
    text: {
      mr: "दर घरापर्यंत नियमित पाणी, गळती रोखणे आणि सर्व भागांत न्याय्य वितरण.",
      en: "Regular water supply to every household, plugging leaks and fair distribution across all areas.",
    },
    points: [
      { mr: "बीएमसीकडून अतिरिक्त पाण्याची मागणी", en: "Pursuing additional water from the BMC" },
      { mr: "वितरण लाईन दुरुस्ती व बोअरवेल", en: "Distribution line repairs and borewells" },
      { mr: "टँकर व्यवस्थेत पारदर्शकता", en: "Transparency in tanker services" },
    ],
    image: "/images/photos/water-review.jpg",
    imageAlt: { mr: "पाणीपुरवठा समीक्षा बैठक", en: "Water supply review meeting" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "water",
  },
  {
    id: "flood-resilient",
    title: { mr: "पूरमुक्त व लवचिक ठाणे", en: "Flood-Free and Resilient Thane" },
    text: {
      mr: "नाला सफाई, डीवाटरिंग पंप आणि २४x७ आपत्ती नियंत्रण यांच्यासह पावसाळ्यातील पाण्याची लवचिकता.",
      en: "Monsoon resilience through drain desilting, dewatering pumps and round-the-clock disaster management.",
    },
    points: [
      { mr: "मे अखेरपर्यंत नाला सफाई", en: "Drain desilting before the monsoon" },
      { mr: "खोल भागांत डीवाटरिंग पंप", en: "Dewatering pumps in low-lying areas" },
      { mr: "२४x७ आपत्ती नियंत्रण कक्ष", en: "24x7 disaster control room" },
    ],
    image: "/images/photos/monsoon-inspection.jpg",
    imageAlt: { mr: "पावसाळी पाहणी", en: "Monsoon inspection" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "flood",
  },
  {
    id: "inclusive",
    title: { mr: "सर्वसमावेशक विकास", en: "Inclusive Development" },
    text: {
      mr: "दिव्यांग, वृद्ध आणि सर्व नागरिकांसाठी सुलभ, समान नागरी सेवा व सामाजिक कल्याण योजना.",
      en: "Accessible, equal civic services and welfare schemes for persons with disabilities, senior citizens and all residents.",
    },
    points: [
      { mr: "दिव्यांग कल्याण योजनांचा आढावा", en: "Review of disability welfare schemes" },
      { mr: "सार्वजनिक ठिकाणांची सुलभता", en: "Accessibility of public spaces" },
      { mr: "सामाजिक संस्थांसोबत संवाद", en: "Dialogue with social organisations" },
    ],
    image: "/images/photos/divyang-review.jpg",
    imageAlt: { mr: "दिव्यांग कल्याण समीक्षा बैठक", en: "Disability welfare review meeting" },
    imageCredit: { mr: "फ्री प्रेस जर्नल", en: "Free Press Journal" },
    icon: "inclusive",
  },
  {
    id: "amenities",
    title: { mr: "उत्तम सार्वजनिक सुविधा", en: "Better Public Amenities" },
    text: {
      mr: "सुंदर बागा, तलाबांचे जतन, सुरक्षित खेळण्याची मैदाने आणि सर्वांसाठी उपयुक्त सार्वजनिक स्थळे.",
      en: "Beautiful gardens, conserved lakes, safe playgrounds and useful public spaces for everyone.",
    },
    points: [
      { mr: "उद्याने व तलाबांचे जतन", en: "Gardens and lake conservation" },
      { mr: "वृक्ष छाटणीसाठी आधुनिक साधने", en: "Modern equipment for tree maintenance" },
      { mr: "पुनर्वसनासाठी सार्वजनिक स्थळे", en: "Public spaces for recreation" },
    ],
    image: "/images/photos/upvan-sunrise.jpg",
    imageAlt: { mr: "उपवन तलाबाजवळ सूर्यास्त", en: "Sunset by Upvan Lake" },
    imageCredit: { mr: "विकिमीडिया कॉमन्स (CC0)", en: "Wikimedia Commons (CC0)" },
    icon: "amenities",
  },
];
