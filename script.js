// ============================================
// ترجمة عربي / إنجليزي
// Arabic / English Translation
// ============================================

const translations = {
    ar: {
        // Navigation
        'Home': 'الرئيسية',
        'Services': 'الخدمات',
        'Gallery': 'الصور والفيديو',
        'About': 'عن الفندق',
        'Contact': 'اتصل بنا',
        'Book Now': 'الحجز',
        'Book & Contact': 'الحجز والاتصال',
        'Information': 'معلومات',
        
        // Hero Section
        'Welcome to Loving Homes': 'مرحباً بكم في لوفينج هومز',
        'The best dog hotel in the city': 'أفضل فندق للكلاب الأليفة في المدينة',
        
        // Features
        'Why Loving Homes?': 'لماذا لوفينج هومز؟',
        'Comfortable Stay': 'إقامة مريحة',
        'Luxurious and comfortable rooms for your beloved dog': 'غرف فاخرة ومريحة لكلبك الحبيب',
        'Healthcare': 'عناية صحية',
        '24/7 health monitoring and care': 'مراقبة صحية على مدار الساعة',
        'Fun Activities': 'أنشطة ممتعة',
        'Games and activities to make your dog happy': 'ألعاب وأنشطة لإسعاد كلبك',
        'Healthy Food': 'طعام صحي',
        'Balanced nutritious meals': 'وجبات غذائية متوازنة',
        
        // Services Page
        'Our Services': 'خدماتنا',
        'Luxury Accommodation': 'الإ��امة الفاخرة',
        'Grooming & Care Services': 'خدمات العناية والنظافة',
        'Training & Exercise': 'تدريب وتمارين',
        'Medical Check-up': 'الفحص الطبي',
        'Special Diet Plans': 'خطط غذائية خاصة',
        'Entertainment & Games': 'الترفيه والألعاب',
        'Day': 'يوم',
        'Price': 'السعر',
        'Included in accommodation': 'مشمول في الإقامة',
        
        // Gallery Page
        'Photos from Our Hotel': 'صور من فندقنا',
        'Videos from the Hotel': 'فيديوهات من الفندق',
        'Dogs Playing': 'كلاب تلعب',
        'Hotel Room': 'غرفة فندقية',
        'Meal Time': 'وقت الطعام',
        'Training Session': 'جلسة تدريب',
        'Dog Bathing': 'كلب يستحم',
        'Happy Dogs': 'كلاب سعيدة',
        'Beautiful Dog': 'كلب جميل',
        'Dog Playing': 'كلب يلعب',
        'Dogs Playing in the Garden': 'الكلاب تلعب في الحديقة',
        'Image Not Available': 'الصورة غير متاحة',
        'Video Not Available': 'الفيديو غير متاح',
        'Gallery Status': 'حالة المعرض',
        'Currently, one photo and one video are available. More content will be added soon.': 'حالياً، صورة واحدة وفيديو واحد متاح. ��يتم إضافة محتوى أكثر قريباً.',
        'Dogs Video': 'فيديو الكلاب',
        'Enjoy watching our beautiful dogs': 'استمتع برؤية كلابنا الجميلة',
        
        // About Page
        'About Loving Homes': 'عن لوفينج هومز',
        'Our Story': 'قصتنا',
        'Our Mission': 'رسالتنا',
        'Our Team': 'فريقنا',
        'Our Values': 'قيمنا',
        'Dr. Ahmed Mohammed': 'د. أحمد محمد',
        'Fatima Ali': 'فاطمة علي',
        'Mahmoud Hassan': 'محمود حسن',
        'Layla Ibrahim': 'ليلى إبراهيم',
        
        // Contact Page
        'Contact Us': 'اتصل بنا',
        'Contact Information': 'معلومات التواصل',
        'Phone': 'الهاتف',
        'Email': 'البريد الإلكتروني',
        'Address': 'العنوان',
        'Working Hours': 'ساعات العمل',
        'Follow Us': 'تابعنا على وسائل التواصل',
        'Send us a Message': 'أرسل لنا رسالة',
        'Full Name': 'الاسم الكامل',
        'Subject': 'الموضوع',
        'Message': 'الرسالة',
        'Send Message': 'إرسال الرسالة',
        'Facebook': 'فيسبوك',
        'Instagram': 'إنستجرام',
        'Twitter': 'تويتر',
        'Hotel Location on Map': 'موقع الفندق على الخريطة (هونج كونج)',
        
        // Booking Page
        'Book Your Dog\'s Stay': 'احجز إقامة لكلبك',
        'Booking Form': 'نموذج الحجز',
        'Owner\'s Full Name': 'الاسم الكامل للمالك',
        'Dog\'s Name': 'اسم الكلب',
        'Dog Breed': 'نوع السلالة',
        'Dog\'s Age (Years)': 'عمر الكلب (بالسنوات)',
        'Health Issues': 'الحالات الصحية والمشاكل الصحية',
        'Special Needs': 'احتياجات خاصة',
        'Dog Behavior': 'سلوك الكلب',
        'Friendly and Social': 'ودود وقابل للاختلاط',
        'Shy or Cautious': 'خجول أو حذر',
        'Aggressive or Sensitive': 'عدواني أو حساس',
        'Mixed': 'مختلط',
        'Check-in Date': 'تاريخ الدخول',
        'Check-out Date': 'تاريخ الخروج',
        'Required Services': 'الخدمات المطلوبة',
        'Grooming & Care': 'خدمات التنظيف والعناية',
        'Special Diet': 'خطة غذائية خاصة',
        'I agree to the terms': 'أوافق على شروط وأحكام الفندق',
        'Confirm Booking': 'تأكيد الحجز',
        'Important Information': 'معلومات مهمة',
        'Booking Request Received Successfully!': 'تم استلام طلب الحجز بنجاح!',
        'We will contact you soon to confirm': 'سيتم التواصل معك قريباً للتأكيد',
        'Message Sent Successfully!': 'تم إرسال رسالتك بنجاح!',
        'We will contact you soon': 'سيتم التواصل معك قريباً',
        'Booking & Contact': 'الحجز والاتصال',
        'Book Your Dog': 'احجز لكلبك',
        'Gallery Information': 'معلومات المعرض',
        
        // Map
        'Loving Homes Hotel': 'فندق لوفينج هومز',
        'Hong Kong': 'هونج كونج',
        
        // Footer
        '© 2026 Loving Homes - All Rights Reserved': 'جميع الحقوق محفوظة © 2026 لوفينج هومز',
        'Loving Homes': 'لوفينج هومز',
    },
    en: {}
};

// ============================================
// Dark Mode - الوضع الداكن
// ============================================

const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeIcon = document.getElementById('darkModeIcon');

// تحميل حالة الوضع الداكن المحفوظة
window.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        if (darkModeIcon) darkModeIcon.textContent = '☀️';
    }
});

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            if (darkModeIcon) darkModeIcon.textContent = '☀️';
            darkModeToggle.title = 'الوضع الفاتح';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            if (darkModeIcon) darkModeIcon.textContent = '🌙';
            darkModeToggle.title = 'الوضع الداكن';
        }
    });
}

// ============================================
// Zoom - تكبير وتصغير
// ============================================

const zoomInBtn = document.getElementById('zoomIn');
const zoomOutBtn = document.getElementById('zoomOut');
const resetZoomBtn = document.getElementById('resetZoom');
const zoomLevelDisplay = document.getElementById('zoomLevel');

let currentZoom = 100;

// تحميل مستوى التكبير المحفوظ
window.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('zoomLevel')) {
        currentZoom = parseInt(localStorage.getItem('zoomLevel'));
        applyZoom(currentZoom);
    }
});

function applyZoom(zoom) {
    document.documentElement.style.fontSize = (16 * (zoom / 100)) + 'px';
    if (zoomLevelDisplay) {
        zoomLevelDisplay.textContent = zoom + '%';
    }
    localStorage.setItem('zoomLevel', zoom);
}

if (zoomInBtn) {
    zoomInBtn.addEventListener('click', function() {
        if (currentZoom < 150) {
            currentZoom += 10;
            applyZoom(currentZoom);
        }
    });
}

if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', function() {
        if (currentZoom > 70) {
            currentZoom -= 10;
            applyZoom(currentZoom);
        }
    });
}

if (resetZoomBtn) {
    resetZoomBtn.addEventListener('click', function() {
        currentZoom = 100;
        applyZoom(currentZoom);
    });
}

// ============================================
// Language Translation - ترجمة اللغات
// ============================================

const langToggle = document.getElementById('langToggle');
const langText = document.querySelector('.lang-text');

// تحميل اللغة المحفوظة
let currentLanguage = localStorage.getItem('language') || 'ar';

window.addEventListener('DOMContentLoaded', function() {
    updateLanguage(currentLanguage);
    setPageDirection();
});

if (langToggle) {
    langToggle.addEventListener('click', function() {
        currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
        localStorage.setItem('language', currentLanguage);
        updateLanguage(currentLanguage);
        setPageDirection();
        
        // تحديث نصوص الخريطة إن وجدت
        updateMapPopup();
    });
}

function setPageDirection() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
}

function updateLanguage(lang) {
    if (langText) {
        langText.textContent = lang === 'ar' ? 'EN' : 'AR';
    }
    
    document.querySelectorAll('[data-en]').forEach(element => {
        if (lang === 'en') {
            const englishText = element.getAttribute('data-en');
            if (englishText) {
                element.textContent = englishText;
            }
        } else {
            const arabicText = element.getAttribute('data-ar');
            if (arabicText) {
                element.textContent = arabicText;
            }
        }
    });
    
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// ============================================
// Validation Functions - دوال التحقق
// ============================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9]{7,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ============================================
// Contact Form Handler - معالج نموذج الاتصال
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm && contactForm.id === 'contactForm') {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const contactName = document.getElementById('contactName') ? document.getElementById('contactName').value.trim() : '';
        const contactEmail = document.getElementById('contactEmail') ? document.getElementById('contactEmail').value.trim() : '';
        const contactPhone = document.getElementById('contactPhone') ? document.getElementById('contactPhone').value.trim() : '';
        const contactSubject = document.getElementById('contactSubject') ? document.getElementById('contactSubject').value.trim() : '';
        const contactMessage = document.getElementById('contactMessage') ? document.getElementById('contactMessage').value.trim() : '';

        // التحقق من عدم ترك الحقول فارغة
        if (!contactName || !contactEmail || !contactPhone || !contactSubject || !contactMessage) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى ملء جميع الحقول المطلوبة' 
                : 'Please fill all required fields';
            alert(alertMessage);
            return;
        }

        // التحقق من البريد الإلكتروني
        if (!validateEmail(contactEmail)) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى إدخال بريد إلكتروني صحيح' 
                : 'Please enter a valid email';
            alert(alertMessage);
            return;
        }

        // التحقق من رقم الهاتف
        if (!validatePhone(contactPhone)) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى إدخال رقم هاتف صحيح (على الأقل 7 أرقام)' 
                : 'Please enter a valid phone number (at least 7 digits)';
            alert(alertMessage);
            return;
        }

        // عرض رسالة النجاح
        const contactSuccessMessage = document.getElementById('contactSuccessMessage');
        if (contactSuccessMessage) {
            contactSuccessMessage.style.display = 'block';
        }
        
        console.log('Contact Data:', {contactName, contactEmail, contactPhone, contactSubject, contactMessage});

        contactForm.reset();

        setTimeout(() => {
            if (contactSuccessMessage) {
                contactSuccessMessage.style.display = 'none';
            }
        }, 3000);

        window.scrollTo(0, 0);
    });
}

// ============================================
// Booking Form Handler - معالج نموذج الحجز
// ============================================

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const ownerName = document.getElementById('ownerName') ? document.getElementById('ownerName').value.trim() : '';
        const email = document.getElementById('email') ? document.getElementById('email').value.trim() : '';
        const phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
        const dogName = document.getElementById('dogName') ? document.getElementById('dogName').value.trim() : '';
        const dogBreed = document.getElementById('dogBreed') ? document.getElementById('dogBreed').value.trim() : '';
        const dogAge = document.getElementById('dogAge') ? document.getElementById('dogAge').value : '';
        const healthIssues = document.getElementById('healthIssues') ? document.getElementById('healthIssues').value.trim() : '';
        const behavior = document.getElementById('behavior') ? document.getElementById('behavior').value : '';
        const checkIn = document.getElementById('checkIn') ? document.getElementById('checkIn').value : '';
        const checkOut = document.getElementById('checkOut') ? document.getElementById('checkOut').value : '';
        const agreeTerms = document.getElementById('agreeTerms') ? document.getElementById('agreeTerms').checked : false;

        // التحقق من عدم ترك الحقول المهمة فارغة
        if (!ownerName || !email || !phone || !dogName || !dogBreed || !dogAge || !healthIssues || !behavior || !checkIn || !checkOut) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى ملء جميع الحقول المطلوبة' 
                : 'Please fill all required fields';
            alert(alertMessage);
            return;
        }

        // التحقق من البريد الإلكتروني
        if (!validateEmail(email)) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى إدخال بريد إلكتروني صحيح' 
                : 'Please enter a valid email';
            alert(alertMessage);
            return;
        }

        // التحقق من رقم الهاتف
        if (!validatePhone(phone)) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى إدخال رقم هاتف صحيح' 
                : 'Please enter a valid phone number';
            alert(alertMessage);
            return;
        }

        // التحقق من الموافقة على الشروط
        if (!agreeTerms) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى الموافقة على الشروط والأحكام' 
                : 'Please agree to terms and conditions';
            alert(alertMessage);
            return;
        }

        // التحقق من تواريخ الحجز
        if (new Date(checkIn) >= new Date(checkOut)) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'تاريخ الخروج يجب أن يكون بعد تاريخ الدخول' 
                : 'Check-out date must be after check-in date';
            alert(alertMessage);
            return;
        }

        // التحقق من أن التواريخ لم تمضِ
        if (new Date(checkIn) < new Date()) {
            const alertMessage = currentLanguage === 'ar' 
                ? 'يرجى اختيار تاريخ دخول في المستقبل' 
                : 'Please select a future check-in date';
            alert(alertMessage);
            return;
        }

        // عرض رسالة النجاح
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.style.display = 'block';
        }
        
        console.log('Booking Data:', {ownerName, email, phone, dogName, dogBreed, dogAge, healthIssues, behavior, checkIn, checkOut});

        bookingForm.reset();

        setTimeout(() => {
            if (successMessage) {
                successMessage.style.display = 'none';
            }
        }, 3000);

        window.scrollTo(0, 0);
    });

    // تحديث تواريخ الحجز المسموح بها
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput && checkOutInput) {
        const today = new Date().toISOString().split('T')[0];
        checkInInput.min = today;
        
        // تحديث الحد الأدنى لتاريخ الخروج
        checkInInput.addEventListener('change', function() {
            if (this.value) {
                const nextDay = new Date(this.value);
                nextDay.setDate(nextDay.getDate() + 1);
                checkOutInput.min = nextDay.toISOString().split('T')[0];
                checkOutInput.value = '';
            }
        });
    }
}

// ============================================
// Tab Navigation - التنقل بين التابز
// ============================================

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        this.classList.add('active');
        const tabElement = document.getElementById(tabName);
        if (tabElement) {
            tabElement.classList.add('active');
        }
    });
});

// ============================================
// Map Initialization - تهيئة الخريطة
// ============================================

let hongKongMap = null;
let hongKongMarker = null;

function initializeMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
        console.log('Map container not found on this page');
        return;
    }

    const hongKongLocation = [22.3193, 114.1694];
    
    hongKongMap = L.map('map').setView(hongKongLocation, 12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(hongKongMap);
    
    const markerText = currentLanguage === 'ar' 
        ? '<b>🐕 لوفينج هومز</b><br>هونج كونج<br>Loving Homes Hotel' 
        : '<b>🐕 Loving Homes</b><br>Hong Kong';
    
    hongKongMarker = L.marker(hongKongLocation).addTo(hongKongMap)
        .bindPopup(markerText)
        .openPopup();
    
    console.log('✅ Map initialized successfully');
}

function updateMapPopup() {
    if (hongKongMarker) {
        const markerText = currentLanguage === 'ar' 
            ? '<b>🐕 لوفينج هومز</b><br>هونج كونج<br>Loving Homes Hotel' 
            : '<b>🐕 Loving Homes</b><br>Hong Kong';
        
        hongKongMarker.setPopupContent(markerText);
        hongKongMarker.openPopup();
    }
}

window.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (typeof L !== 'undefined') {
            initializeMap();
        }
    }, 100);
});

// ============================================
// Navigation Active Link
// ============================================

window.addEventListener('DOMContentLoaded', function() {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-links a');
    
    menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentLocation || 
            href === currentLocation + 'index.html' ||
            (currentLocation.endsWith('/') && href === 'index.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});

// ============================================
// Input Animation
// ============================================

const inputs = document.querySelectorAll('input, textarea, select');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            this.style.borderColor = '#8B4513';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#A0522D';
    });
});

// ============================================
// Scroll Animation
// ============================================

window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.feature-card, .service-item, .gallery-item, .video-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// ============================================
// Loading Animation
// ============================================

window.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.feature-card, .service-item, .team-member, .video-item, .gallery-item');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ============================================
// Smooth Page Loading
// ============================================

window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// ============================================
// Back to Top Button
// ============================================

const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '⬆️';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.display = 'none';
backToTopBtn.style.position = 'fixed';
backToTopBtn.style.bottom = '20px';
backToTopBtn.style.right = '20px';
backToTopBtn.style.backgroundColor = '#8B4513';
backToTopBtn.style.color = 'white';
backToTopBtn.style.border = 'none';
backToTopBtn.style.borderRadius = '50%';
backToTopBtn.style.width = '50px';
backToTopBtn.style.height = '50px';
backToTopBtn.style.fontSize = '24px';
backToTopBtn.style.cursor = 'pointer';
backToTopBtn.style.zIndex = '99';
backToTopBtn.style.transition = 'all 0.3s ease';

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Print Friendly
// ============================================

window.printPage = function() {
    window.print();
};

// ============================================
// FAQ Toggle Function
// ============================================

function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

window.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const currentFaqItem = this.parentElement;
            
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentFaqItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                }
            });
        });
    });
});

// ============================================
// Initialize
// ============================================

window.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Loving Homes Website - All scripts loaded successfully!');
    console.log('🌐 Current Language: ' + currentLanguage);
    console.log('🔍 Zoom Level: ' + currentZoom + '%');
    console.log('🌙 Dark Mode: ' + (localStorage.getItem('darkMode') === 'enabled' ? 'Enabled' : 'Disabled'));
    console.log('📱 Tab Navigation: Ready');
    console.log('📧 Contact & Booking: Ready');
    console.log('🗺️ Map Integration: Ready');
});