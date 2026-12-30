'use strict';

const translations = {
  en: {
    languageLabel: 'Language', heroEyebrow: 'Your neighbourhood store in Shiggaon', shopName: 'Sanjeevini Medical & General Stores', heroSubtitle: 'Your trusted pharmacy',
    tagMedicines: 'Medicines', tagPrinting: 'Printing', tagXerox: 'Xerox', tagLamination: 'Lamination', heroMedicineCta: 'WhatsApp for Medicines', directions: 'Get Directions',
    servicesTitle: 'Our Services', servicesSubtitle: 'Everything you need in one place', medicinesTitle: 'Medicines', medicinesDesc: 'Prescription medicines and everyday healthcare essentials from trusted brands.', medicineInquire: 'Enquire on WhatsApp →',
    printingTitle: 'Printing', printingDesc: 'Document and file printing with quick turnaround.', sendDocument: 'Send document →', xeroxTitle: 'Xerox', xeroxDesc: 'Clear photocopies in black and white or colour.', xeroxEnquire: 'Enquire now →', laminationTitle: 'Lamination', laminationDesc: 'Protect your important documents with lamination.', laminationEnquire: 'Enquire now →',
    howTitle: 'How It Works', howSubtitle: 'Choose the service you need', medicineFlowTitle: 'Ordering Medicines', medStep1Title: 'Message us', medStep1Desc: 'Contact the store on WhatsApp and share a clear photo of your prescription, if applicable.', medStep2Title: 'We check availability', medStep2Desc: 'We will confirm medicine availability and any applicable details with you.', medStep3Title: 'Visit and collect', medStep3Desc: 'Visit the shop to complete your purchase and collect the medicines.', medicineFlowCta: 'WhatsApp for Medicines',
    printFlowTitle: 'Sending Files for Print / Xerox', printStep1Title: 'Send your file', printStep1Desc: 'Share your document on WhatsApp and mention the print or Xerox requirements.', printStep2Title: 'We prepare it', printStep2Desc: 'We review the instructions and prepare your print or photocopies.', printStep3Title: 'Pick it up', printStep3Desc: 'Visit the shop and collect your completed documents.', printFlowCta: 'WhatsApp for Print / Xerox',
    visitTitle: 'Visit Us', visitSubtitle: 'We look forward to serving you', locationTitle: '📍 Location', openMaps: 'Open in Maps', callMessageTitle: '📞 Call or Message', hoursText: 'Daily, 9:00 AM – 9:30 PM (IST)', call: 'Call', whatsapp: 'WhatsApp',
    trustTitle: 'Store Information', pharmacistLabel: 'Registered Pharmacist:', prescriptionNote: "Schedule H / prescription medicines are dispensed only against a valid doctor's prescription.", paymentsTitle: 'Accepted Payments', paymentsDesc: 'UPI (PhonePe, Google Pay, Paytm) and Cash', cash: 'Cash', medicineShort: 'Medicine', printShort: 'Print', directionsShort: 'Directions', rights: 'All rights reserved.', footerLine: 'Built with care for our community',
    statusOpen: '● Open now', statusClosed: '● Closed now'
  },
  kn: {
    languageLabel: 'ಭಾಷೆ', heroEyebrow: 'ಶಿಗ್ಗಾವಿಯ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಅಂಗಡಿ', shopName: 'ಸಂಜೀವಿನಿ ಮೆಡಿಕಲ್ & ಜನರಲ್ ಸ್ಟೋರ್ಸ್', heroSubtitle: 'ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಔಷಧಾಲಯ',
    tagMedicines: 'ಔಷಧಿಗಳು', tagPrinting: 'ಪ್ರಿಂಟಿಂಗ್', tagXerox: 'ಜೆರಾಕ್ಸ್', tagLamination: 'ಲ್ಯಾಮಿನೇಷನ್', heroMedicineCta: 'ಔಷಧಿಗಳಿಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ', directions: 'ದಾರಿ ತಿಳಿಯಿರಿ',
    servicesTitle: 'ನಮ್ಮ ಸೇವೆಗಳು', servicesSubtitle: 'ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಗಳು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ', medicinesTitle: 'ಔಷಧಿಗಳು', medicinesDesc: 'ವಿಶ್ವಾಸಾರ್ಹ ಬ್ರ್ಯಾಂಡ್‌ಗಳ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಔಷಧಿಗಳು ಮತ್ತು ದೈನಂದಿನ ಆರೋಗ್ಯ ಅಗತ್ಯ ವಸ್ತುಗಳು.', medicineInquire: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ →',
    printingTitle: 'ಪ್ರಿಂಟಿಂಗ್', printingDesc: 'ದಾಖಲೆಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳ ತ್ವರಿತ ಪ್ರಿಂಟಿಂಗ್ ಸೇವೆ.', sendDocument: 'ದಾಖಲೆ ಕಳುಹಿಸಿ →', xeroxTitle: 'ಜೆರಾಕ್ಸ್', xeroxDesc: 'ಕಪ್ಪು-ಬಿಳುಪು ಮತ್ತು ಬಣ್ಣದ ಸ್ಪಷ್ಟ ಫೋಟೋಕಾಪಿ ಸೇವೆ.', xeroxEnquire: 'ಈಗ ವಿಚಾರಿಸಿ →', laminationTitle: 'ಲ್ಯಾಮಿನೇಷನ್', laminationDesc: 'ನಿಮ್ಮ ಪ್ರಮುಖ ದಾಖಲೆಗಳನ್ನು ಲ್ಯಾಮಿನೇಷನ್ ಮೂಲಕ ರಕ್ಷಿಸಿ.', laminationEnquire: 'ಈಗ ವಿಚಾರಿಸಿ →',
    howTitle: 'ಸೇವೆ ಪಡೆಯುವ ವಿಧಾನ', howSubtitle: 'ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ', medicineFlowTitle: 'ಔಷಧಿಗಳನ್ನು ಪಡೆಯುವುದು', medStep1Title: 'ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ', medStep1Desc: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಅಂಗಡಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಅಗತ್ಯವಿದ್ದರೆ ವೈದ್ಯರ ಚೀಟಿಯ ಸ್ಪಷ್ಟ ಫೋಟೋ ಕಳುಹಿಸಿ.', medStep2Title: 'ಲಭ್ಯತೆ ಪರಿಶೀಲನೆ', medStep2Desc: 'ಔಷಧಿಗಳ ಲಭ್ಯತೆ ಮತ್ತು ಅಗತ್ಯ ವಿವರಗಳನ್ನು ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.', medStep3Title: 'ಅಂಗಡಿಗೆ ಬಂದು ಪಡೆಯಿರಿ', medStep3Desc: 'ಖರೀದಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಔಷಧಿಗಳನ್ನು ಪಡೆಯಲು ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ.', medicineFlowCta: 'ಔಷಧಿಗಳಿಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    printFlowTitle: 'ಪ್ರಿಂಟ್ / ಜೆರಾಕ್ಸ್‌ಗಾಗಿ ಫೈಲ್ ಕಳುಹಿಸುವುದು', printStep1Title: 'ನಿಮ್ಮ ಫೈಲ್ ಕಳುಹಿಸಿ', printStep1Desc: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದಾಖಲೆಯನ್ನು ಕಳುಹಿಸಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಅಥವಾ ಜೆರಾಕ್ಸ್ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.', printStep2Title: 'ನಾವು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ', printStep2Desc: 'ನಿಮ್ಮ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಪ್ರಿಂಟ್ ಅಥವಾ ಫೋಟೋಕಾಪಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.', printStep3Title: 'ಬಂದು ಪಡೆದುಕೊಳ್ಳಿ', printStep3Desc: 'ಸಿದ್ಧವಾದ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲು ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ.', printFlowCta: 'ಪ್ರಿಂಟ್ / ಜೆರಾಕ್ಸ್‌ಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    visitTitle: 'ನಮ್ಮ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ', visitSubtitle: 'ನಿಮಗೆ ಸೇವೆ ನೀಡಲು ನಾವು ಸಂತೋಷಪಡುತ್ತೇವೆ', locationTitle: '📍 ವಿಳಾಸ', openMaps: 'ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ', callMessageTitle: '📞 ಕರೆ ಅಥವಾ ಸಂದೇಶ', hoursText: 'ಪ್ರತಿದಿನ, ಬೆಳಿಗ್ಗೆ 9:00 – ರಾತ್ರಿ 9:30 (IST)', call: 'ಕರೆ ಮಾಡಿ', whatsapp: 'ವಾಟ್ಸಾಪ್',
    trustTitle: 'ಅಂಗಡಿಯ ಮಾಹಿತಿ', pharmacistLabel: 'ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್:', prescriptionNote: 'ಶೆಡ್ಯೂಲ್ H / ವೈದ್ಯರ ಚೀಟಿ ಅಗತ್ಯವಿರುವ ಔಷಧಿಗಳನ್ನು ಮಾನ್ಯ ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಇದ್ದಾಗ ಮಾತ್ರ ವಿತರಿಸಲಾಗುತ್ತದೆ.', paymentsTitle: 'ಸ್ವೀಕರಿಸುವ ಪಾವತಿ ವಿಧಾನಗಳು', paymentsDesc: 'UPI (PhonePe, Google Pay, Paytm) ಮತ್ತು ನಗದು', cash: 'ನಗದು', medicineShort: 'ಔಷಧಿ', printShort: 'ಪ್ರಿಂಟ್', directionsShort: 'ದಾರಿ', rights: 'ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.', footerLine: 'ನಮ್ಮ ಸಮುದಾಯದ ಕಾಳಜಿಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ',
    statusOpen: '● ಈಗ ತೆರೆದಿದೆ', statusClosed: '● ಈಗ ಮುಚ್ಚಿದೆ'
  }
};

function applyLanguage(language) {
  const lang = translations[language] ? language : 'en';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) element.textContent = translations[lang][key];
  });
  const selector = document.getElementById('languageSelect');
  if (selector) selector.value = lang;
  try { localStorage.setItem('sanjeevini-language', lang); } catch (_) { /* Storage may be disabled. */ }
  updateStoreStatus();
}

class Carousel {
  constructor() {
    this.slides = [...document.querySelectorAll('.carousel-slide')];
    this.dots = [...document.querySelectorAll('.dot')];
    this.currentSlide = 0;
    this.interval = null;
    if (!this.slides.length) return;
    this.dots.forEach((dot, index) => dot.addEventListener('click', () => this.goToSlide(index)));
    const container = document.querySelector('.carousel-container');
    if (container) {
      container.addEventListener('mouseenter', () => this.stop());
      container.addEventListener('mouseleave', () => this.start());
      container.addEventListener('focusin', () => this.stop());
      container.addEventListener('focusout', () => this.start());
    }
    this.start();
  }
  goToSlide(index) {
    if (!this.slides.length || index < 0 || index >= this.slides.length) return;
    this.slides[this.currentSlide]?.classList.remove('active');
    this.dots[this.currentSlide]?.classList.remove('active-dot');
    this.dots[this.currentSlide]?.removeAttribute('aria-current');
    this.currentSlide = index;
    this.slides[index].classList.add('active');
    this.dots[index]?.classList.add('active-dot');
    this.dots[index]?.setAttribute('aria-current', 'true');
  }
  next() { this.goToSlide((this.currentSlide + 1) % this.slides.length); }
  start() {
    if (this.interval || this.slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.interval = window.setInterval(() => this.next(), 4500);
  }
  stop() { if (this.interval) window.clearInterval(this.interval); this.interval = null; }
}

function updateStoreStatus() {
  const badge = document.getElementById('storeStatus');
  if (!badge) return;
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(now);
  const hour = Number(parts.find(part => part.type === 'hour')?.value || 0);
  const minute = Number(parts.find(part => part.type === 'minute')?.value || 0);
  const currentMinutes = hour * 60 + minute;
  const isOpen = currentMinutes >= 540 && currentMinutes < 1290; // 09:00–21:30 IST
  const language = document.documentElement.lang === 'kn' ? 'kn' : 'en';
  badge.textContent = translations[language][isOpen ? 'statusOpen' : 'statusClosed'];
  badge.classList.toggle('is-open', isOpen);
  badge.classList.toggle('is-closed', !isOpen);
}

function initRevealAnimations() {
  const elements = document.querySelectorAll('.service-card, .workflow-card, .contact-card');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(element => observer.observe(element));
}

document.addEventListener('DOMContentLoaded', () => {
  new Carousel();
  const languageSelect = document.getElementById('languageSelect');
  let savedLanguage = 'en';
  try { savedLanguage = localStorage.getItem('sanjeevini-language') || 'en'; } catch (_) { /* Ignore unavailable storage. */ }
  applyLanguage(savedLanguage);
  languageSelect?.addEventListener('change', event => applyLanguage(event.target.value));

  updateStoreStatus();
  window.setInterval(updateStoreStatus, 60 * 1000);
  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kolkata', year: 'numeric' }).format(new Date());
  initRevealAnimations();
});
