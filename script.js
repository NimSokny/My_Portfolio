// Theme + Language Switchers (Dark/Light + EN/KM)
const themeToggleBtn = document.getElementById('themeToggle');
const languageToggleBtn = document.getElementById('languageToggle');
const languageLabel = languageToggleBtn ? languageToggleBtn.querySelector('.lang-label') : null;

const TRANSLATIONS = {
    en: {
        'page.title': 'Nim Sokny - Web Developer Portfolio',
        'controls.switchToKm': 'Switch to Khmer',
        'controls.switchToEn': 'Switch to English',
        'controls.switchToLight': 'Switch to Light mode',
        'controls.switchToDark': 'Switch to Dark mode',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.experience': 'Experience',
        'nav.education': 'Education',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'home.greeting': "Hello, I'm",
        'home.title': 'Web Developer',
        'home.description': 'Creating modern and responsive web experiences',
        'home.ctaContact': 'Get In Touch',
        'home.ctaProjects': 'View Projects',
        'home.profileAlt': 'Profile Image',
        'about.title': 'About Me',
        'about.p1': "I'm a passionate 19-year-old web developer with 2 years of experience in creating dynamic and user-friendly websites. Currently studying at Passerelles numériques Cambodia (PNC), I'm constantly expanding my knowledge and skills in web development.",
        'about.p2': 'I specialize in building responsive websites using HTML, CSS, and JavaScript. I love turning ideas into reality through clean code and modern design principles.',
        'about.fullName': 'Full Name',
        'about.age': 'Age',
        'about.ageValue': '19 years old',
        'about.role': 'Role',
        'about.roleValue': 'Web Developer',
        'about.experience': 'Experience',
        'about.experienceValue': '2 years',
        'skills.title': 'Skills',
        'skills.htmlDesc': 'Semantic markup and structure',
        'skills.cssDesc': 'Styling and responsive design',
        'skills.jsDesc': 'Interactive web functionality',
        'skills.tsDesc': 'Type-safe JavaScript',
        'skills.bootstrapDesc': 'Framework for rapid development',
        'skills.responsiveTitle': 'Responsive Design',
        'skills.responsiveDesc': 'Mobile-first approach',
        'skills.cleanCodeTitle': 'Clean Code',
        'skills.cleanCodeDesc': 'Best practices and standards',
        'skills.sassDesc': 'CSS preprocessor',
        'skills.tailwindDesc': 'Utility-first CSS framework',
        'skills.vueDesc': 'Progressive JavaScript framework',
        'skills.nodeDesc': 'JavaScript runtime',
        'skills.laravelDesc': 'PHP web framework',
        'skills.phpDesc': 'Server-side scripting',
        'skills.pythonDesc': 'General-purpose programming',
        'skills.mysqlDesc': 'Relational database management',
        'skills.mongoDesc': 'NoSQL database',
        'skills.awsDesc': 'Cloud computing services',
        'skills.githubDesc': 'Version control and collaboration',
        'skills.wordpressDesc': 'Content management system',
        'skills.uxTitle': 'UX/UI Design Tools',
        'skills.uxDesc': 'Figma, Adobe XD, Sketch',
        'skills.toggleMore': 'See More Skills',
        'skills.toggleLess': 'See Less Skills',
        'experience.title': 'Experience',
        'experience.roleTitle': 'Web Developer',
        'experience.duration': '2 Years Experience',
        'experience.description': 'Developed and maintained multiple websites, ensuring responsive design and optimal user experience. Collaborated with teams to deliver high-quality web solutions using modern technologies.',
        'education.title': 'Education',
        'education.school': 'Passerelles numériques Cambodia (PNC)',
        'education.duration': 'Currently Studying',
        'education.description': 'Pursuing comprehensive training in IT and web development, gaining strong foundations in programming, database management, and modern web technologies.',
        'projects.title': 'Projects',
        'projects.portfolioTitle': 'Personal Portfolio',
        'projects.portfolioDesc': 'A modern, responsive portfolio website showcasing skills and projects.',
        'projects.ecommerceTitle': 'E-commerce Website',
        'projects.ecommerceDesc': 'A responsive e-commerce platform with product listings and cart functionality.',
        'projects.taskTitle': 'Task Management App',
        'projects.taskDesc': 'An interactive task management application with CRUD operations.',
        'projects.rentalTitle': 'Rental Service (VC1)',
        'projects.rentalDesc': 'A rental service platform for property management and booking.',
        'projects.cloudTitle': 'Cloud Hosting (Deployment)',
        'projects.cloudDesc': 'Cloud hosting solution with automated deployment and scaling.',
        'projects.petTitle': 'UX/UI Design (Pets Selling)',
        'projects.petDesc': 'User-friendly pet selling platform with modern UI/UX design.',
        'projects.musicTitle': 'JavaScript (Music Player)',
        'projects.musicDesc': 'Interactive music player with playlist management and controls.',
        'projects.liveDemo': 'Live Demo',
        'projects.github': 'GitHub',
        'projects.toggleMore': 'See More Projects',
        'projects.toggleLess': 'See Less Projects',
        'contact.title': 'Contact Me',
        'contact.email': 'Email',
        'contact.location': 'Location',
        'contact.locationValue': 'Phnom Penh, Cambodia',
        'contact.phone': 'Phone',
        'contact.placeholderName': 'Your Name',
        'contact.placeholderEmail': 'Your Email',
        'contact.placeholderMessage': 'Your Message',
        'contact.sendButton': 'Send Message',
        'contact.alertSuccess': 'Thank you {name}! Your message has been sent successfully.',
        'contact.alertFillAll': 'Please fill in all fields.',
        'footer.rights': '© 2024 Nim Sokny. All rights reserved.'
    },
    km: {
        'page.title': 'Nim Sokny - Portfolio អ្នកអភិវឌ្ឍន៍វេប',
        'controls.switchToKm': 'ប្តូរទៅភាសាខ្មែរ',
        'controls.switchToEn': 'ប្តូរទៅភាសាអង់គ្លេស',
        'controls.switchToLight': 'ប្តូរទៅរបៀបពន្លឺ',
        'controls.switchToDark': 'ប្តូរទៅរបៀបងងឹត',
        'nav.home': 'ទំព័រដើម',
        'nav.about': 'អំពីខ្ញុំ',
        'nav.skills': 'ជំនាញ',
        'nav.experience': 'បទពិសោធន៍',
        'nav.education': 'ការសិក្សា',
        'nav.projects': 'គម្រោង',
        'nav.contact': 'ទំនាក់ទំនង',
        'home.greeting': 'សួស្តី ខ្ញុំឈ្មោះ',
        'home.title': 'អ្នកអភិវឌ្ឍន៍វេប',
        'home.description': 'បង្កើតបទពិសោធន៍វេបទំនើប និងឆបគ្នានឹងគ្រប់ឧបករណ៍',
        'home.ctaContact': 'ទាក់ទងខ្ញុំ',
        'home.ctaProjects': 'មើលគម្រោង',
        'home.profileAlt': 'រូបថតប្រវត្តិរូប',
        'about.title': 'អំពីខ្ញុំ',
        'about.p1': 'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍វេបដែលមានចំណង់ចំណូលចិត្ត អាយុ 19 ឆ្នាំ និងមានបទពិសោធន៍ 2 ឆ្នាំក្នុងការបង្កើតគេហទំព័រដែលមានភាពរស់រវើក និងងាយស្រួលប្រើ។ បច្ចុប្បន្ន ខ្ញុំកំពុងសិក្សានៅ Passerelles numériques Cambodia (PNC) ហើយខ្ញុំតែងតែបន្ថែមចំណេះដឹង និងជំនាញក្នុងការអភិវឌ្ឍន៍វេប។',
        'about.p2': 'ខ្ញុំឯកទេសក្នុងការបង្កើតគេហទំព័រដែលឆបគ្នានឹងគ្រប់ឧបករណ៍ ដោយប្រើ HTML, CSS និង JavaScript។ ខ្ញុំចូលចិត្តបម្លែងគំនិតឲ្យក្លាយជាការពិត ដោយប្រើកូដស្អាត និងគោលការណ៍រចនាទំនើប។',
        'about.fullName': 'ឈ្មោះពេញ',
        'about.age': 'អាយុ',
        'about.ageValue': '19 ឆ្នាំ',
        'about.role': 'តួនាទី',
        'about.roleValue': 'អ្នកអភិវឌ្ឍន៍វេប',
        'about.experience': 'បទពិសោធន៍',
        'about.experienceValue': '2 ឆ្នាំ',
        'skills.title': 'ជំនាញ',
        'skills.htmlDesc': 'រចនាសម្ព័ន្ធ HTML ដែលមានន័យ និងច្បាស់លាស់',
        'skills.cssDesc': 'ការតុបតែងរចនា និងការរចនាឆបគ្នានឹងគ្រប់ឧបករណ៍',
        'skills.jsDesc': 'មុខងារអន្តរកម្មលើវេប',
        'skills.tsDesc': 'JavaScript មានប្រភេទ (Type) សុវត្ថិភាព',
        'skills.bootstrapDesc': 'Framework សម្រាប់អភិវឌ្ឍន៍បានលឿន',
        'skills.responsiveTitle': 'Responsive Design',
        'skills.responsiveDesc': 'វិធីសាស្ត្រ Mobile-first',
        'skills.cleanCodeTitle': 'Clean Code',
        'skills.cleanCodeDesc': 'គោលការណ៍ល្អៗ និងស្តង់ដារ',
        'skills.sassDesc': 'CSS Preprocessor',
        'skills.tailwindDesc': 'CSS Framework បែប Utility-first',
        'skills.vueDesc': 'JavaScript Framework បែប Progressive',
        'skills.nodeDesc': 'Runtime សម្រាប់ JavaScript',
        'skills.laravelDesc': 'PHP Web Framework',
        'skills.phpDesc': 'ស្គ្រីបផ្នែកម៉ាស៊ីនមេ (Server-side)',
        'skills.pythonDesc': 'កម្មវិធីភាសាទូទៅ (General-purpose)',
        'skills.mysqlDesc': 'ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យបែប Relational',
        'skills.mongoDesc': 'មូលដ្ឋានទិន្នន័យ NoSQL',
        'skills.awsDesc': 'សេវាកម្ម Cloud Computing',
        'skills.githubDesc': 'Version Control និងការសហការគ្នា',
        'skills.wordpressDesc': 'ប្រព័ន្ធគ្រប់គ្រងមាតិកា (CMS)',
        'skills.uxTitle': 'ឧបករណ៍ UX/UI Design',
        'skills.uxDesc': 'Figma, Adobe XD, Sketch',
        'skills.toggleMore': 'មើលជំនាញបន្ថែម',
        'skills.toggleLess': 'បិទជំនាញបន្ថែម',
        'experience.title': 'បទពិសោធន៍',
        'experience.roleTitle': 'អ្នកអភិវឌ្ឍន៍វេប',
        'experience.duration': 'បទពិសោធន៍ 2 ឆ្នាំ',
        'experience.description': 'បានអភិវឌ្ឍន៍ និងថែទាំគេហទំព័រជាច្រើន ដើម្បីធានាថាមានការរចនាឆបគ្នានឹងគ្រប់ឧបករណ៍ និងបទពិសោធន៍អ្នកប្រើល្អបំផុត។ បានសហការជាមួយក្រុម ដើម្បីផ្តល់ដំណោះស្រាយវេបដែលមានគុណភាពខ្ពស់ ដោយប្រើបច្ចេកវិទ្យាទំនើប។',
        'education.title': 'ការសិក្សា',
        'education.school': 'Passerelles numériques Cambodia (PNC)',
        'education.duration': 'កំពុងសិក្សា',
        'education.description': 'កំពុងបន្តការបណ្តុះបណ្តាលទូលំទូលាយក្នុងវិស័យ IT និងការអភិវឌ្ឍន៍វេប ដោយទទួលបានមូលដ្ឋានរឹងមាំក្នុងការសរសេរកម្មវិធី ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ និងបច្ចេកវិទ្យាវេបទំនើប។',
        'projects.title': 'គម្រោង',
        'projects.portfolioTitle': 'Portfolio ផ្ទាល់ខ្លួន',
        'projects.portfolioDesc': 'គេហទំព័រ Portfolio ទំនើប និងឆបគ្នានឹងគ្រប់ឧបករណ៍ សម្រាប់បង្ហាញជំនាញ និងគម្រោង។',
        'projects.ecommerceTitle': 'គេហទំព័រពាណិជ្ជកម្មអេឡិចត្រូនិក',
        'projects.ecommerceDesc': 'វេទិកាពាណិជ្ជកម្មអេឡិចត្រូនិកដែលឆបគ្នានឹងគ្រប់ឧបករណ៍ មានបញ្ជីផលិតផល និងមុខងារកន្ត្រកទិញឥវ៉ាន់។',
        'projects.taskTitle': 'កម្មវិធីគ្រប់គ្រងភារកិច្ច',
        'projects.taskDesc': 'កម្មវិធីគ្រប់គ្រងភារកិច្ចដែលមានអន្តរកម្ម ជាមួយ CRUD operations។',
        'projects.rentalTitle': 'សេវាកម្មជួល (VC1)',
        'projects.rentalDesc': 'វេទិកាសេវាកម្មជួលសម្រាប់គ្រប់គ្រងអចលនទ្រព្យ និងការកក់។',
        'projects.cloudTitle': 'Cloud Hosting (Deployment)',
        'projects.cloudDesc': 'ដំណោះស្រាយ Cloud hosting ជាមួយការដាក់ឲ្យដំណើរការ និងពង្រីកដោយស្វ័យប្រវត្តិ។',
        'projects.petTitle': 'UX/UI Design (លក់សត្វចិញ្ចឹម)',
        'projects.petDesc': 'វេទិកាលក់សត្វចិញ្ចឹមដែលងាយស្រួលប្រើ ជាមួយរចនាបទ UI/UX ទំនើប។',
        'projects.musicTitle': 'JavaScript (Music Player)',
        'projects.musicDesc': 'Music player មានអន្តរកម្ម ជាមួយការគ្រប់គ្រង playlist និងការគ្រប់គ្រង controls។',
        'projects.liveDemo': 'មើលផ្ទាល់',
        'projects.github': 'GitHub',
        'projects.toggleMore': 'មើលគម្រោងបន្ថែម',
        'projects.toggleLess': 'បិទគម្រោងបន្ថែម',
        'contact.title': 'ទំនាក់ទំនង',
        'contact.email': 'អ៊ីមែល',
        'contact.location': 'ទីតាំង',
        'contact.locationValue': 'ភ្នំពេញ ប្រទេសកម្ពុជា',
        'contact.phone': 'ទូរស័ព្ទ',
        'contact.placeholderName': 'ឈ្មោះរបស់អ្នក',
        'contact.placeholderEmail': 'អ៊ីមែលរបស់អ្នក',
        'contact.placeholderMessage': 'សាររបស់អ្នក',
        'contact.sendButton': 'ផ្ញើសារ',
        'contact.alertSuccess': 'អរគុណ {name}! សាររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ។',
        'contact.alertFillAll': 'សូមបំពេញព័ត៌មានទាំងអស់។',
        'footer.rights': '© 2024 Nim Sokny. រក្សាសិទ្ធិគ្រប់យ៉ាង។'
    }
};

function getTranslation(lang, key) {
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function formatTranslation(message, params) {
    return String(message).replace(/\{(\w+)\}/g, (_, token) => (params && params[token] != null ? params[token] : ''));
}

let currentLang = 'en';
let currentTheme = 'dark';
let typingSequence = 0;

function setThemeToggleUI() {
    if (!themeToggleBtn) return;

    const icon = themeToggleBtn.querySelector('i');
    if (icon) {
        icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    const nextThemeLabelKey = currentTheme === 'dark' ? 'controls.switchToLight' : 'controls.switchToDark';
    const label = getTranslation(currentLang, nextThemeLabelKey);
    themeToggleBtn.setAttribute('aria-label', label);
    themeToggleBtn.setAttribute('title', label);
}

function setLanguageToggleUI() {
    if (!languageToggleBtn) return;

    if (languageLabel) {
        languageLabel.textContent = currentLang === 'km' ? 'EN' : 'KH';
    }

    const nextLangKey = currentLang === 'km' ? 'controls.switchToEn' : 'controls.switchToKm';
    const label = getTranslation(currentLang, nextLangKey);
    languageToggleBtn.setAttribute('aria-label', label);
    languageToggleBtn.setAttribute('title', label);
}

function startTypeEffect(text) {
    const homeTitle = document.querySelector('.home-title');
    if (!homeTitle) return;

    const seq = ++typingSequence;
    homeTitle.textContent = '';

    let i = 0;
    const step = () => {
        if (seq !== typingSequence) return;
        if (i < text.length) {
            homeTitle.textContent += text.charAt(i);
            i += 1;
            setTimeout(step, 100);
        }
    };

    setTimeout(step, 100);
}

function applyTheme(theme, { persist = true } = {}) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (persist) {
        try {
            localStorage.setItem('theme', currentTheme);
        } catch (_) {}
    }

    setThemeToggleUI();
}

function applyLanguage(lang, { persist = true, animateTitle = true } = {}) {
    currentLang = lang === 'km' ? 'km' : 'en';
    document.documentElement.setAttribute('data-lang', currentLang);
    document.documentElement.lang = currentLang;

    if (persist) {
        try {
            localStorage.setItem('lang', currentLang);
        } catch (_) {}
    }

    document.title = getTranslation(currentLang, 'page.title');

    const homeTitle = document.querySelector('.home-title');
    const homeTitleText = getTranslation(currentLang, 'home.title');
    if (homeTitle) {
        if (animateTitle) {
            startTypeEffect(homeTitleText);
        } else {
            homeTitle.textContent = homeTitleText;
        }
    }
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        if (homeTitle && el === homeTitle) return;
        el.textContent = getTranslation(currentLang, key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (!key) return;
        el.setAttribute('placeholder', getTranslation(currentLang, key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        if (!key) return;
        el.setAttribute('alt', getTranslation(currentLang, key));
    });

    setThemeToggleUI();
    setLanguageToggleUI();
}

function resolveInitialTheme() {
    const fromAttr = document.documentElement.getAttribute('data-theme');
    if (fromAttr === 'light' || fromAttr === 'dark') return fromAttr;

    try {
        const stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') return stored;
    } catch (_) {}

    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function resolveInitialLang() {
    const fromAttr = document.documentElement.getAttribute('data-lang');
    if (fromAttr === 'km' || fromAttr === 'en') return fromAttr;

    try {
        const stored = localStorage.getItem('lang');
        if (stored === 'km' || stored === 'en') return stored;
    } catch (_) {}

    const browserLang = (navigator.language || '').toLowerCase();
    return browserLang.startsWith('km') ? 'km' : 'en';
}

applyTheme(resolveInitialTheme(), { persist: false });
applyLanguage(resolveInitialLang(), { persist: false, animateTitle: true });

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
}

if (languageToggleBtn) {
    languageToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'km' ? 'en' : 'km', { animateTitle: true });
    });
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });
}

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Fade-in Animation on Scroll
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
    fadeInObserver.observe(element);
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = (document.getElementById('name')?.value || '').trim();
        const email = (document.getElementById('email')?.value || '').trim();
        const message = (document.getElementById('message')?.value || '').trim();

        if (name && email && message) {
            const msg = formatTranslation(getTranslation(currentLang, 'contact.alertSuccess'), { name });
            alert(msg);
            contactForm.reset();
        } else {
            alert(getTranslation(currentLang, 'contact.alertFillAll'));
        }
    });
}

// Add active class styling for nav links (create dynamically if needed)
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #00ff88 !important;
        background: rgba(0, 255, 136, 0.1);
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Parallax Effect for Home Section (Subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const homeContent = document.querySelector('.home-content');
    const homeImage = document.querySelector('.home-image');
    
    if (scrolled < window.innerHeight) {
        homeContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        homeImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Add hover effect to skill cards (Enhanced interaction)
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Button click effect
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const x = e.clientX - e.target.offsetLeft;
        const y = e.clientY - e.target.offsetTop;
        
        const ripple = document.createElement('span');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        background: var(--ripple-color, rgba(255, 255, 255, 0.5));
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

console.log('Portfolio website loaded successfully!');

// See More Skills Toggle
const seeMoreBtn = document.getElementById('seeMoreBtn');
const hiddenSkills = document.querySelectorAll('.hidden-skill');

if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', () => {
        const nextExpanded = seeMoreBtn.getAttribute('data-expanded') !== 'true';

        hiddenSkills.forEach(skill => {
            skill.classList.toggle('visible', nextExpanded);
        });

        seeMoreBtn.setAttribute('data-expanded', String(nextExpanded));
        const key = nextExpanded ? 'skills.toggleLess' : 'skills.toggleMore';
        seeMoreBtn.setAttribute('data-i18n', key);
        seeMoreBtn.textContent = getTranslation(currentLang, key);
    });
}

// See More Projects Toggle
const seeMoreProjectsBtn = document.getElementById('seeMoreProjectsBtn');
const hiddenProjects = document.querySelectorAll('.hidden-project');

if (seeMoreProjectsBtn) {
    seeMoreProjectsBtn.addEventListener('click', () => {
        const nextExpanded = seeMoreProjectsBtn.getAttribute('data-expanded') !== 'true';

        hiddenProjects.forEach(project => {
            project.classList.toggle('visible', nextExpanded);
        });

        seeMoreProjectsBtn.setAttribute('data-expanded', String(nextExpanded));
        const key = nextExpanded ? 'projects.toggleLess' : 'projects.toggleMore';
        seeMoreProjectsBtn.setAttribute('data-i18n', key);
        seeMoreProjectsBtn.textContent = getTranslation(currentLang, key);
    });
}
