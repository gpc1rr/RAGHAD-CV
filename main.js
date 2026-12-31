// --- 1. قاموس النصوص للتبديل بين اللغات (عربي / إنجليزي) ---
const translations = {
    en: {
        langText: "عربي / Arabic",
        navCertText: "Certificates",
        nameText: "Raghad Bandar",
        titleText: "Junior Web Developer",
        profileTitle: "PROFILE",
        profileContent: "Programming and Web Development Technology graduate (Associate Degree, expected January 2027) with a foundation in front-end and back-end web development, cooperative training in IT support, and AI certificates from SDAIA. Open to work in Jeddah or Riyadh.",
        educationTitle: "EDUCATION",
        degreeText: "Associate Degree in Programming and Web Development Technology",
        collegeText: "Technical College (TVTC), Jeddah",
        dateText: "2023 – January 2027 (Expected)",
        skillsTitle: "SKILLS",
        softSkill1: "Problem Solving",
        softSkill2: "Teamwork",
        coursesTitle: "COURSES",
        course1: "Fundamentals of Artificial Intelligence (SDAIA)",
        course2: "Artificial Intelligence Concepts and Advanced Applications (SDAIA)",
        course3: "Using Modern Technologies for Business Development and Management (Ariad Training Center)",
        galleryTitle: "CERTIFICATES GALLERY",
        certText1: "AI Principles - SDAIA",
        certText2: "Advanced AI - SDAIA",
        certText3: "Business Development - Ariad",
        languageTitle: "LANGUAGE",
        langArabic: "Arabic:",
        langArabicLevel: "Native",
        langEnglish: "English:",
        langEnglishLevel: "Intermediate",
        location: "Jeddah, Saudi Arabia",
        softSkill3: "Time Management",
        experienceTitle: "EXPERIENCE",
        jobTitle: "IT Support Trainee (Cooperative Training)",
        jobPlace: "National Center for Meteorology, Jeddah",
        jobText: "Provided technical support for devices in the IT department.",
        projectsTitle: "PROJECTS",
        wisalName: "WISAL: Graduation Project (Team of 6)",
        wisalText: "Multilingual website and mobile app connecting Grand Mosque visitors in Makkah with service providers. I managed the MySQL database, connected it to the website and worked on connecting the Flutter app to it.",
        smartText: "Bilingual web app that estimates project risks and delays, with finish-date forecasts and a risk register. Built with AI-assisted development.",
        demo: "Live demo",
        code: "Code"
    },
    ar: {
        langText: "English",
        navCertText: "الشهادات",
        nameText: "رغد بندر",
        titleText: "مطوّرة ويب",
        profileTitle: "الملخص المهني",
        profileContent: "خريجة دبلوم تقنية البرمجة وتطوير الويب (التخرج المتوقع يناير 2027)، لديها أساس في تطوير الواجهات الأمامية والخلفية، وتدريب تعاوني في الدعم التقني، وشهادات في الذكاء الاصطناعي من سدايا. متاحة للعمل في جدة أو الرياض.",
        educationTitle: "التعليم",
        degreeText: "دبلوم تقنية البرمجة وتطوير الويب",
        collegeText: "الكلية التقنية (المؤسسة العامة للتدريب التقني والمهني)، جدة",
        dateText: "2023 – يناير 2027 (متوقع)",
        skillsTitle: "المهارات",
        softSkill1: "حل المشكلات",
        softSkill2: "العمل الجماعي",
        coursesTitle: "الدورات التدريبية",
        course1: "مبادئ الذكاء الاصطناعي (سدايا)",
        course2: "مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدمة (سدايا)",
        course3: "استخدام التقنيات الحديثة لتطوير وإدارة الأعمال (مركز أرياد للتدريب)",
        galleryTitle: "معرض الشهادات",
        certText1: "مبادئ الذكاء الاصطناعي - سدايا",
        certText2: "الذكاء الاصطناعي المتقدم - سدايا",
        certText3: "تطوير الأعمال - أرياد",
        languageTitle: "اللغات",
        langArabic: "العربية:",
        langArabicLevel: "اللغة الأم",
        langEnglish: "الإنجليزية:",
        langEnglishLevel: "متوسط",
        location: "جدة، المملكة العربية السعودية",
        softSkill3: "إدارة الوقت",
        experienceTitle: "الخبرة",
        jobTitle: "متدربة دعم تقني (تدريب تعاوني)",
        jobPlace: "المركز الوطني للأرصاد، جدة",
        jobText: "تقديم الدعم التقني للأجهزة في إدارة تقنية المعلومات.",
        projectsTitle: "المشاريع",
        wisalName: "وصال: مشروع تخرج (فريق من 6 أعضاء)",
        wisalText: "موقع وتطبيق جوال بعدة لغات يربطان زوار المسجد الحرام بمقدمي الخدمات. توليت قاعدة بيانات MySQL وربطها بالموقع، وعملت على ربط تطبيق Flutter بها.",
        smartText: "تطبيق ويب ثنائي اللغة يقدّر مخاطر المشاريع وتأخيرها، مع توقّع تاريخ الانتهاء وسجل للمخاطر. طُوّر بمساعدة أدوات الذكاء الاصطناعي.",
        demo: "عرض مباشر",
        code: "الكود"
    }
};

let currentLang = 'en'; // اللغة الافتراضية إنجليزي

// دالة آمنة لتحديث النصوص
function safeSetText(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.innerText = text;
    }
}

// زر التبديل بين اللغات
const langToggleBtn = document.getElementById('langToggleBtn');
if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        
        // تغيير اتجاه الصفحة (من اليمين لليسار والعكس) وتغيير الخط
        if (currentLang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
            document.body.classList.add('arabic-font');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', 'en');
            document.body.classList.remove('arabic-font');
        }

        const t = translations[currentLang];

        // تحديث النصوص في الصفحة بشكل آمن
        safeSetText('lang-text', t.langText);
        safeSetText('nav-cert-text', t.navCertText);
        safeSetText('name-text', t.nameText);
        safeSetText('title-text', t.titleText);
        safeSetText('profile-title', t.profileTitle);
        safeSetText('profile-content', t.profileContent);
        safeSetText('education-title', t.educationTitle);
        safeSetText('degree-text', t.degreeText);
        safeSetText('college-text', t.collegeText);
        safeSetText('date-text', t.dateText);
        safeSetText('skills-title', t.skillsTitle);
        safeSetText('soft-skill-1', t.softSkill1);
        safeSetText('soft-skill-2', t.softSkill2);
        safeSetText('courses-title', t.coursesTitle);
        safeSetText('course-1', t.course1);
        safeSetText('course-2', t.course2);
        safeSetText('course-3', t.course3);
        safeSetText('gallery-title', t.galleryTitle);
        safeSetText('cert-text-1', t.certText1);
        safeSetText('cert-text-2', t.certText2);
        safeSetText('cert-text-3', t.certText3);
        safeSetText('language-title', t.languageTitle);
        safeSetText('lang-arabic', t.langArabic);
        safeSetText('lang-arabic-level', t.langArabicLevel);
        safeSetText('lang-english', t.langEnglish);
        safeSetText('lang-english-level', t.langEnglishLevel);

        // النصوص المضافة: كل عنصر يحمل مفتاح ترجمته في data-t
        document.querySelectorAll('[data-t]').forEach(el => { el.innerText = t[el.dataset.t]; });
    });
}


// --- 2. جافا سكريبت معرض الشهادات (Slideshow) ---
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    
    if (slides.length === 0) return;
    
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex - 1].style.display = "block";  
    if (dots.length > 0 && dots[slideIndex - 1]) {
        dots[slideIndex - 1].className += " active";
    }
}