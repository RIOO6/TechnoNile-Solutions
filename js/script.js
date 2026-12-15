/*
  TECHNONILE SITE SETTINGS — EDIT THESE VALUES BEFORE PUBLISHING.
  Keep the WhatsApp number in international format with digits only:
  Example format: 2499XXXXXXXX (no +, spaces or dashes).
  Leave a value as an empty string if you do not have it yet.
*/
const SITE_CONFIG = {
  whatsapp: "+249904126930", // EDIT: Your business WhatsApp number, e.g. "2499XXXXXXXX"
  email: "reyadry999@gmail.com",     // EDIT: Your business email, e.g. "hello@yourdomain.com"
  phone: "249904126930",     // EDIT: Optional public phone number, e.g. "+249 ..."
  location: "Khartoum, Sudan" // EDIT: Change if your service area is different
};

const translations = {
  en: {
    navServices:"Our work",navTeams:"Our teams",navWork:"Our work",navAbout:"About",navContact:"Let’s talk",navContactDetails:"Contact info",
    eyebrow:"BUSINESS DEVELOPMENT & DIGITAL TRANSFORMATION",heroTitle:"Technology that<br><em>moves business</em><br>forward.",
    heroLead:"TechnoNile is a business development and digital solutions company. We help businesses improve overall performance through a stronger professional image, a clearer digital presence and modernized operations.",
    heroCta:"Start a project",heroExplore:"Explore what we do",heroProof:"More organized. More professional. More accessible. Better equipped to grow.",
    coreLabel:"CONNECTED CAPABILITIES",coreSub:"DIGITAL × INFRASTRUCTURE",tagWeb:"Web systems",tagWebSmall:"Designed to perform",tagNetwork:"Network infrastructure",tagNetworkSmall:"Built to connect",
    heroBottom:"BUSINESS DIGITIZATION / DIGITAL PRESENCE / TECHNOLOGY / BUSINESS IMPROVEMENT",
    stripLabel:"OUR MISSION",stripText:"To help businesses and institutions improve their operations, strengthen their market presence and unlock growth opportunities through integrated business and technology solutions.",
    servicesEyebrow:"OUR FOUR AREAS OF WORK",servicesTitle:"Business meets technology.<br><em>Progress follows.</em>",servicesIntro:"We combine branding and design, website and software development, business process digitization and IT infrastructure to create solutions tailored to each organization's needs.",
    serviceDigitization:"Business Digitization",digitizationDesc:"Modernize the way work is managed with organized digital processes and information.",
    digitizationItem1:"Modern administrative processes",digitizationItem2:"Digital records & information",digitizationItem3:"Connected workflows",digitizationItem4:"Management systems & dashboards",
    servicePresence:"Digital Presence & Branding",presenceDesc:"We create visual identities, brand materials and digital experiences that help your organization communicate with confidence.",
    presenceItem1:"Graphic design & visual identity",presenceItem2:"Company profiles & brand materials",presenceItem3:"Websites & digital channels",presenceItem4:"Customer communication",
    serviceTechnology:"Technology & Infrastructure",technologyDesc:"Dependable technology foundations and hands-on technical expertise for your organization.",
    technologyItem1:"Software development",technologyItem2:"IT systems & infrastructure",technologyItem3:"Networking & connectivity",technologyItem4:"Technical support",
    serviceImprovement:"Business Improvement",improvementDesc:"Turn operational challenges into practical changes that help your organization perform better.",
    improvementItem1:"Identify operational weaknesses",improvementItem2:"Practical improvement solutions",improvementItem3:"More efficient processes",improvementItem4:"Stronger organizational performance",
    serviceWeb:"Web development",serviceWebDesc:"Purpose-built websites and web applications that make your organization easier to find, use and work with.",
    webItem1:"Business & organization websites",webItem2:"Custom web applications",webItem3:"Registration & management systems",webItem4:"Databases, dashboards & integrations",
    serviceNetwork:"Network infrastructure",serviceNetworkDesc:"Professional network planning, installation and configuration delivered by our specialized networking team.",
    netItem1:"LAN design & installation",netItem2:"Routers, switches & access points",netItem3:"Structured cabling & connectivity",netItem4:"Network troubleshooting & optimization",
    serviceSystems:"Digital systems",serviceSystemsDesc:"Turn repetitive processes and scattered information into organized digital workflows.",
    sysItem1:"Data & record management",sysItem2:"Admin panels & reporting",sysItem3:"Online forms & registrations",sysItem4:"Workflow digitization",
    serviceSupport:"IT support & services",serviceSupportDesc:"Practical assistance to keep your digital tools and workplace technology working reliably.",
    supItem1:"Technical troubleshooting",supItem2:"Hardware & software support",supItem3:"Setup, deployment & maintenance",supItem4:"Technology consulting",
    teamEyebrow:"CONNECTED EXPERTISE",teamTitle:"Different disciplines.<br><em>One coordinated team.</em>",teamIntro:"We bring business and technology expertise together under one point of contact, matching the right specialists to each organization's needs.",
    teamWebLabel:"DELIVERY DISCIPLINE 01",teamWeb:"Web development team",teamWebDesc:"Developers focused on responsive interfaces, backend logic, databases and tailored digital products.",
    teamNetLabel:"DELIVERY DISCIPLINE 02",teamNet:"Network infrastructure team",teamNetDesc:"Networking specialists focused on planning, physical installation, device configuration and reliable connectivity.",
    teamBrandLabel:"DELIVERY DISCIPLINE 03",teamBrand:"Digital presence & branding team",teamBrandDesc:"Designers and brand specialists creating visual identities, brand materials, company profiles and digital experiences.",
    discussTeam:"Discuss a web project",discussNetwork:"Discuss a network project",discussBrand:"Discuss a branding project",teamNote:"<strong>One conversation. The right expertise.</strong> We coordinate the work, connect you with the right specialists and keep the project moving.",
    workEyebrow:"SELECTED CAPABILITIES",workTitle:"From idea to<br><em>working solution.</em>",workIntro:"A glimpse of the types of digital products and technical work we can deliver. Replace these examples with approved client projects as your portfolio grows.",
    workType1:"DIGITAL PLATFORMS",workTitle1:"Registration & management systems",workDesc1:"Structured data capture, administration and reporting in one connected application.",
    workType2:"WEB EXPERIENCES",workTitle2:"Business & organization websites",workDesc2:"Responsive websites that communicate clearly and build credibility.",
    workType3:"IT INFRASTRUCTURE",workTitle3:"Office network deployments",workDesc3:"Planned connectivity, structured cabling and configured network equipment.",
    portfolioNote:"Illustrative capability previews — add real project screenshots and case studies before presenting these as completed client work.",
    processEyebrow:"HOW WE WORK",processTitle:"Clear process.<br><em>Solid delivery.</em>",processIntro:"Good technology starts with understanding the problem. We keep the process clear from the first conversation to handover.",processCta:"Tell us what you need",
    step1Title:"Understand",step1Desc:"We listen, ask the right questions and define the actual need.",step2Title:"Plan",step2Desc:"We identify the scope, specialists, resources and practical approach.",step3Title:"Build & implement",step3Desc:"The relevant team carries out the work with clear communication.",step4Title:"Handover & support",step4Desc:"We review the result, hand it over and discuss ongoing support.",
    contactEyebrow:"LET’S TALK ABOUT YOUR NEXT STEP",contactTitle:"Get in touch",contactIntro:"We are here to help you succeed. Tell us about your project or idea.",
    formName:"Full name",formEmail:"Email or phone",formCompany:"Company",formLocation:"Location",formWebsite:"Website (if available)",formService:"What do you need?",formMessage:"Tell us about your project or idea",
    formSubmit:"Prepare inquiry",formHint:"This form prepares a message using your email app or WhatsApp once contact details are configured.",
    footerLine:"Technology that moves business forward.",footerLocation:"KHARTOUM · SUDAN",backTop:"BACK TO TOP ↑"
  },
  ar: {
    navServices:"مجالات عملنا",navTeams:"فرق العمل",navWork:"أعمالنا",navAbout:"منهجيتنا",navContact:"تواصل معنا",navContactDetails:"معلومات التواصل",
    eyebrow:"تطوير الأعمال والتحول الرقمي",heroTitle:"تقنية تدفع<br><em>أعمالك إلى</em><br>الأمام.",
    heroLead:"تكنو نايل شركة متخصصة في تطوير الأعمال والحلول الرقمية. نساعد الشركات على تحسين أدائها العام من خلال تطوير صورتها المهنية وتعزيز حضورها الرقمي وتحديث أساليب إدارة عملياتها.",
    heroCta:"ابدأ مشروعك",heroExplore:"اكتشف مجالات عملنا",heroProof:"أعمال أكثر تنظيماً واحترافية وسهولة في الوصول، واستعداداً أفضل للنمو.",
    coreLabel:"قدرات تقنية متكاملة",coreSub:"حلول رقمية × بنية تحتية",tagWeb:"الأنظمة والمواقع",tagWebSmall:"مصممة لتؤدي بكفاءة",tagNetwork:"البنية التحتية للشبكات",tagNetworkSmall:"اتصال يعتمد عليه",
    heroBottom:"رقمنة الأعمال / الحضور الرقمي / التقنية / تطوير الأعمال",
    stripLabel:"رسالتنا",stripText:"مساعدة الشركات والمؤسسات على تطوير عملياتها وتعزيز حضورها في السوق وفتح آفاق للنمو عبر حلول متكاملة للأعمال والتقنية.",
    servicesEyebrow:"مجالات عملنا الأربعة",servicesTitle:"الأعمال تلتقي بالتقنية.<br><em>ومنها يبدأ التقدم.</em>",servicesIntro:"نجمع بين بناء العلامات التجارية والتصميم، وتطوير المواقع والبرمجيات، ورقمنة إجراءات العمل، والبنية التحتية لتقنية المعلومات لتقديم حلول تناسب احتياجات كل مؤسسة.",
    serviceDigitization:"رقمنة الأعمال",digitizationDesc:"تحديث أساليب إدارة العمل من خلال إجراءات ومعلومات رقمية منظمة.",
    digitizationItem1:"تحديث الإجراءات الإدارية",digitizationItem2:"السجلات والمعلومات الرقمية",digitizationItem3:"مسارات عمل مترابطة",digitizationItem4:"أنظمة الإدارة ولوحات المعلومات",
    servicePresence:"الحضور الرقمي والهوية التجارية",presenceDesc:"نصمم الهويات البصرية والمواد التعريفية والتجارب الرقمية لمساعدة مؤسستك على التواصل بثقة.",
    presenceItem1:"التصميم الجرافيكي والهوية البصرية",presenceItem2:"الملفات التعريفية ومواد العلامة التجارية",presenceItem3:"المواقع والقنوات الرقمية",presenceItem4:"التواصل مع العملاء",
    serviceTechnology:"التقنية والبنية التحتية",technologyDesc:"أسس تقنية موثوقة وخبرات عملية تلبي احتياجات مؤسستك.",
    technologyItem1:"تطوير البرمجيات",technologyItem2:"أنظمة وتقنية المعلومات",technologyItem3:"الشبكات والاتصال",technologyItem4:"الدعم الفني",
    serviceImprovement:"تطوير الأعمال",improvementDesc:"تحويل التحديات التشغيلية إلى تغييرات عملية تساعد مؤسستك على تحسين أدائها.",
    improvementItem1:"تحديد نقاط الضعف التشغيلية",improvementItem2:"حلول عملية للتحسين",improvementItem3:"إجراءات أكثر كفاءة",improvementItem4:"تعزيز الأداء المؤسسي",
    serviceWeb:"تطوير المواقع والويب",serviceWebDesc:"مواقع وتطبيقات ويب مصممة لتسهيل وصول العملاء إلى مؤسستك والتفاعل معها.",
    webItem1:"مواقع الشركات والمؤسسات",webItem2:"تطبيقات ويب مخصصة",webItem3:"أنظمة التسجيل والإدارة",webItem4:"قواعد البيانات ولوحات التحكم والربط",
    serviceNetwork:"البنية التحتية للشبكات",serviceNetworkDesc:"تخطيط وتركيب وتهيئة الشبكات باحترافية من خلال فريقنا المتخصص في الشبكات.",
    netItem1:"تصميم وتركيب الشبكات المحلية",netItem2:"أجهزة التوجيه والمحولات ونقاط الوصول",netItem3:"تمديد الكابلات وتجهيز الاتصال",netItem4:"معالجة أعطال الشبكات وتحسينها",
    serviceSystems:"الأنظمة الرقمية",serviceSystemsDesc:"تحويل الإجراءات المتكررة والمعلومات المتفرقة إلى مسارات عمل رقمية منظمة.",
    sysItem1:"إدارة البيانات والسجلات",sysItem2:"لوحات الإدارة والتقارير",sysItem3:"النماذج والتسجيل الإلكتروني",sysItem4:"رقمنة إجراءات العمل",
    serviceSupport:"خدمات ودعم تقنية المعلومات",serviceSupportDesc:"مساعدة عملية لضمان عمل أدواتك الرقمية وتقنيات مكان العمل بصورة موثوقة.",
    supItem1:"تشخيص المشكلات التقنية",supItem2:"دعم الأجهزة والبرمجيات",supItem3:"الإعداد والتشغيل والصيانة",supItem4:"الاستشارات التقنية",
    teamEyebrow:"خبرات متكاملة",teamTitle:"تخصصات مختلفة.<br><em>فريق واحد متكامل.</em>",teamIntro:"نجمع خبرات الأعمال والتقنية ضمن نقطة تواصل واحدة، ونختار المختصين المناسبين لاحتياجات كل مؤسسة.",
    teamWebLabel:"مجال التنفيذ 01",teamWeb:"فريق تطوير المواقع",teamWebDesc:"مطورون متخصصون في واجهات المواقع، والبرمجة الخلفية، وقواعد البيانات، والمنتجات الرقمية المصممة حسب الحاجة.",
    teamNetLabel:"مجال التنفيذ 02",teamNet:"فريق البنية التحتية للشبكات",teamNetDesc:"مختصون في تخطيط الشبكات وتركيبها ميدانياً وتهيئة أجهزتها وتوفير اتصال مستقر.",
    teamBrandLabel:"مجال التنفيذ 03",teamBrand:"فريق الحضور الرقمي والهوية التجارية",teamBrandDesc:"مصممون ومتخصصون في العلامات التجارية لإنشاء الهويات البصرية والمواد التعريفية للشركات والتجارب الرقمية.",
    discussTeam:"ناقش مشروع موقع إلكتروني",discussNetwork:"ناقش مشروع شبكة",discussBrand:"ناقش مشروع هوية تجارية",teamNote:"<strong>تواصل واحد. الخبرة المناسبة.</strong> ننسق العمل ونربطك بالمختصين المناسبين ونتابع تقدم المشروع.",
    workEyebrow:"نماذج من قدراتنا",workTitle:"من الفكرة إلى<br><em>حل يعمل فعلياً.</em>",workIntro:"لمحة عن أنواع المنتجات الرقمية والأعمال التقنية التي يمكننا تنفيذها. استبدل هذه النماذج بمشاريع عملاء موثقة ومعتمدة مع نمو معرض أعمالك.",
    workType1:"منصات رقمية",workTitle1:"أنظمة التسجيل والإدارة",workDesc1:"جمع منظم للبيانات وإدارتها وإعداد التقارير من خلال تطبيق واحد مترابط.",
    workType2:"تجارب الويب",workTitle2:"مواقع الشركات والمؤسسات",workDesc2:"مواقع متجاوبة تعرض المعلومات بوضوح وتعزز المصداقية.",
    workType3:"البنية التحتية",workTitle3:"تجهيز شبكات المكاتب",workDesc3:"تخطيط الاتصال وتمديد الكابلات وتهيئة معدات الشبكة.",
    portfolioNote:"هذه نماذج توضيحية للقدرات — أضف صور مشاريع حقيقية ودراسات حالة قبل عرضها كأعمال منفذة لعملاء.",
    processEyebrow:"كيف نعمل",processTitle:"خطوات واضحة.<br><em>تنفيذ متقن.</em>",processIntro:"تبدأ التقنية الناجحة بفهم المشكلة. نحافظ على وضوح خطوات العمل من أول تواصل وحتى التسليم.",processCta:"أخبرنا بما تحتاج",
    step1Title:"نفهم احتياجك",step1Desc:"نستمع إليك ونطرح الأسئلة المناسبة لتحديد الاحتياج الفعلي.",step2Title:"نخطط",step2Desc:"نحدد نطاق العمل والمختصين والموارد والطريقة العملية للتنفيذ.",step3Title:"ننفذ",step3Desc:"يتولى الفريق المختص تنفيذ العمل مع إبقائك على اطلاع بالتقدم.",step4Title:"نسلم وندعم",step4Desc:"نراجع النتيجة ونسلم المشروع ونناقش الدعم المستمر عند الحاجة.",
    contactEyebrow:"لنتحدث عن خطوتك التالية",contactTitle:"تواصل معنا",contactIntro:"نحن هنا لمساعدتك على النجاح. أخبرنا عن مشروعك أو فكرتك.",
    formName:"الاسم الكامل",formEmail:"البريد الإلكتروني أو الهاتف",formCompany:"الشركة",formLocation:"الموقع",formWebsite:"الموقع الإلكتروني (إن وُجد)",formService:"ما الخدمة التي تحتاجها؟",formMessage:"أخبرنا عن مشروعك أو فكرتك",
    formSubmit:"جهّز رسالة الاستفسار",formHint:"بعد إضافة بيانات التواصل، سيجهز النموذج رسالة عبر تطبيق البريد أو واتساب.",
    footerLine:"حلول تقنية تدفع أعمالك نحو المستقبل.",footerLocation:"الخرطوم · السودان",backTop:"العودة للأعلى ↑"
  }
};

let currentLang = "en";
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function initMotion() {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.documentElement.classList.add("motion-ready");
  const revealSelectors = [
    ".hero-copy",
    ".hero-bottomline",
    ".intro-strip .strip-inner",
    ".section-heading",
    ".service-card",
    ".team-card",
    ".team-note",
    ".work-card",
    ".step",
    ".portfolio-disclaimer",
    ".process-layout > div",
    ".contact-panel",
    ".footer-main",
    ".footer-bottom"
  ];
  const revealElements = document.querySelectorAll(revealSelectors.join(","));

  [".service-card", ".team-card", ".work-card", ".step"].forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${index * 85}ms`);
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

initMotion();

function setLanguage(lang) {
  currentLang = lang;
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key] !== undefined) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    if (translations[lang][key] !== undefined) el.innerHTML = translations[lang][key];
  });
  langToggle.textContent = isArabic ? "EN" : "عربي";
  langToggle.setAttribute("aria-label", isArabic ? "Switch to English" : "التبديل إلى العربية");
  document.getElementById("name").placeholder = isArabic ? "الاسم" : "Name";
  document.getElementById("reply").placeholder = isArabic ? "كيف يمكننا التواصل معك؟" : "How can we reach you?";
  document.getElementById("message").placeholder = isArabic ? "اكتب نبذة قصيرة عن مشروعك..." : "A short description of your project...";
  document.title = isArabic ? "تكنو نايل للحلول | تطوير الأعمال والتحول الرقمي" : "TechnoNile Solutions | Business Development & Digital Transformation";
  document.querySelectorAll(".contact-form select option").forEach((option, index) => {
    const arOptions = ["رقمنة الأعمال","الحضور الرقمي والهوية التجارية","التصميم الجرافيكي","التقنية والبنية التحتية","تطوير الأعمال","أخرى / لست متأكداً"];
    const enOptions = ["Business Digitization","Digital Presence & Branding","Graphic design","Technology & Infrastructure","Business Improvement","Other / Not sure"];
    option.textContent = isArabic ? arOptions[index] : enOptions[index];
  });
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "en" ? "ar" : "en"));
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const reply = document.getElementById("reply").value.trim();
  const company = document.getElementById("company").value.trim();
  const location = document.getElementById("location").value.trim();
  const website = document.getElementById("website").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent("TechnoNile project inquiry — " + service);
  const businessDetails = `Company: ${company || "Not provided"}\nLocation: ${location || "Not provided"}\nWebsite: ${website || "Not provided"}`;
  const body = encodeURIComponent(`Name: ${name}\nContact: ${reply}\n${businessDetails}\nService: ${service}\n\nProject details:\n${message || "Not provided"}`);
  const whatsappText = encodeURIComponent(`Hello TechnoNile Solutions,\n\nName: ${name}\nMy contact: ${reply}\n${businessDetails}\nService: ${service}\n\nProject details:\n${message || "Not provided"}`);
  if (SITE_CONFIG.whatsapp.trim()) {
    window.open(`https://wa.me/${SITE_CONFIG.whatsapp.trim()}?text=${whatsappText}`, "_blank", "noopener");
  } else if (SITE_CONFIG.email.trim()) {
    window.location.href = `mailto:${SITE_CONFIG.email.trim()}?subject=${subject}&body=${body}`;
  } else {
    const hint = document.getElementById("formHint");
    hint.textContent = currentLang === "ar"
      ? "يرجى إضافة رقم واتساب أو بريد إلكتروني في أعلى ملف js/script.js لتفعيل إرسال الاستفسارات."
      : "Add your WhatsApp number or email at the top of js/script.js to activate inquiry delivery.";
    hint.classList.add("config-warning");
    hint.scrollIntoView({behavior:"smooth",block:"nearest"});
  }
});
