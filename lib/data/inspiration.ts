import type { Bilingual } from "./types";

export interface Inspiration {
  id: string;
  name: Bilingual;
  role: Bilingual;
  text: Bilingual;
  image: string;
  imageAlt: Bilingual;
}

export const inspirations: Inspiration[] = [
  {
    id: "anand-dighe",
    name: { mr: "धर्मवीर आनंद दिघे", en: "Dharmaveer Anand Dighe" },
    role: { mr: "ठाण्यातील शिवसेनेचे आदर्श नेते", en: "An inspirational Shiv Sena leader of Thane" },
    text: {
      mr: "‘ठाण्याचे साहेब’ म्हणून जनतेच्या ह्रदयात राखलेले धर्मवीर आनंद दिघे. सामान्य माणसाच्या दुःखात उभे राहणे, निःस्वार्थ सामाजिक कार्य आणि बिनाधार लोकांसाठी लढणे हे त्यांचे जीवनतत्त्व ठाण्याच्या सेवाभावी राजकारणाचा अविस्मरणीय वारसा आहे. या वारशातूनच सेवा, समर्पण आणि विकासाची प्रेरणा येते.",
      en: "Remembered by the people of Thane as ‘Saheb’, Dharmaveer Anand Dighe lived a life of standing with the common man in times of hardship, selfless social work and fighting for those without support. That legacy is an unforgettable inheritance of Thane's service-oriented politics, and it is from this legacy that the inspiration for service, dedication and development comes.",
    },
    image: "/images/inspiration/anand-dighe.png",
    imageAlt: { mr: "धर्मवीर आनंद दिघे यांचे छायाचित्र", en: "Photograph of Dharmaveer Anand Dighe" },
  },
  {
    id: "balasaheb-thackeray",
    name: { mr: "बाळासाहेब ठाकरे", en: "Balasaheb Thackeray" },
    role: { mr: "शिवसेनेचे संस्थापक अध्यक्ष, प्रख्यात व्यंग्यचित्रकार", en: "Founder of the Shiv Sena, renowned cartoonist" },
    text: {
      mr: "शिवसेनेचे संस्थापक अध्यक्ष, प्रख्यात व्यंग्यचित्रकार आणि मराठी अस्मितेचे जोरदार आवाज — बाळासाहेब ठाकरे. निर्भय नेतृत्व, स्पष्ट भाषण आणि लोकांशी जोडलेला नात्याचा जीवनमंत्र यांमुळे ते आजही अनेकांसाठी प्रेरणास्थान आहेत. जनतेला केंद्रस्थानी ठेवणारी त्यांची विचारप्रणाली मार्गदर्शक आहे.",
      en: "Founder of the Shiv Sena, celebrated cartoonist and a powerful voice of Marathi identity — Balasaheb Thackeray. His fearless leadership, plain speaking and lifelong bond with ordinary people make him an inspiration to this day. His people-first way of thinking continues to be a guiding force.",
    },
    image: "/images/inspiration/balasaheb-thackeray.png",
    imageAlt: { mr: "बाळासाहेब ठाकरे यांचे छायाचित्र", en: "Photograph of Balasaheb Thackeray" },
  },
];
