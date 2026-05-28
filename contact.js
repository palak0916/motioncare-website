
const EMAILJS_SERVICE_ID  = 'service_xp5obbs';  
const EMAILJS_TEMPLATE_ID = 'template_aieeceq';  
const EMAILJS_PUBLIC_KEY  = 'F6Yigo2XKsXaXRyTp';  


// ── APPOINTMENT TYPE TOGGLE ──
function setApptType(type) {
  const clinic = document.getElementById('attClinic');
  const home   = document.getElementById('attHome');
  const addr   = document.getElementById('homeAddr');
  if (clinic) clinic.classList.toggle('active', type === 'clinic');
  if (home)   home.classList.toggle('active',   type === 'home');
  if (addr)   addr.style.display = type === 'home' ? 'block' : 'none';
}

// ── FORM SUBMISSION ──
async function submitForm() {
  const name      = document.getElementById('fname')?.value.trim();
  const phone     = document.getElementById('fphone')?.value.trim();
  const email     = document.getElementById('femail')?.value.trim();
  const age       = document.getElementById('fage')?.value.trim();
  const specialist= document.getElementById('fspec')?.value;
  const condition = document.getElementById('fcond')?.value.trim();
  const date      = document.getElementById('fdate')?.value;
  const time      = document.getElementById('ftime')?.value;
  const homeAddr  = document.querySelector('#homeAddr textarea')?.value.trim();
  const notes     = document.querySelectorAll('textarea')[1]?.value.trim();
  const apptType  = document.getElementById('attHome')?.classList.contains('active') ? 'Home Visit' : 'Clinic Visit';

  // ── Validate required fields ──
  if (!name)      { shakeField('fname');  return; }
  if (!phone)     { shakeField('fphone'); return; }
  if (!condition) { shakeField('fcond');  return; }

  // ── Disable button & show loading ──
  const btn = document.querySelector('.btn-gold.full');
  const originalText = btn.textContent;
  btn.textContent = '⏳ Sending…';
  btn.disabled = true;

  
  const templateParams = {
    patient_name:   name,
    patient_phone:  phone,
    patient_email:  email  || 'Not provided',
    patient_age:    age    || 'Not provided',
    appointment_type: apptType,
    specialist:     specialist,
    condition:      condition,
    preferred_date: date   || 'Flexible',
    preferred_time: time   || 'Flexible',
    home_address:   homeAddr || 'N/A',
    extra_notes:    notes  || 'None',
    submitted_at:   new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  };

  try {
    // Send email via EmailJS 
await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
// Also log to Google Sheets
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzoRyAz2Kv0wOi-lV1y6sBnh32tFKfecz0OqNjQn5viZtvhAQvyWCbrq-pvLbYnXY0hmA/exec'; 
fetch(SHEET_URL, {
  method: 'POST',
  body: JSON.stringify(templateParams)
});

    // ── Success ──
    const msg = document.getElementById('form-msg');
    if (msg) {
      msg.innerHTML = '✅ <strong>Appointment Request Received!</strong> Our team will call you within 2 hours to confirm your booking.';
      msg.style.display = 'block';
      msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => { msg.style.display = 'none'; }, 7000);
    }
    // Clear fields
    ['fname', 'fphone', 'femail', 'fage', 'fcond'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.querySelectorAll('textarea').forEach(t => t.value = '');

  } catch (err) {
    console.error('EmailJS error:', err);
    const msg = document.getElementById('form-msg');
    if (msg) {
      msg.innerHTML = '❌ <strong>Submission failed.</strong> Please call us directly at +91 98765 43210 or try again.';
      msg.style.color = '#e05050';
      msg.style.display = 'block';
      setTimeout(() => { msg.style.display = 'none'; msg.style.color = ''; }, 8000);
    }
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}

// ── SHAKE INVALID FIELD ──
function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = '#e05050';
  el.style.animation = 'shake .4s ease';
  el.focus();
  setTimeout(() => { el.style.animation = ''; el.style.borderColor = ''; }, 800);
}

// Shake keyframe injection
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}`;
document.head.appendChild(shakeStyle);

// ── INIT DEFAULTS ──
document.addEventListener('DOMContentLoaded', () => {
  setApptType('clinic');
  
  emailjs.init(EMAILJS_PUBLIC_KEY);
});
