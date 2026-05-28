/* shared-layout.js —  navbar + footer + mobile menu into every page */

(function () {
  const navbarHTML = `
  <nav class="navbar" id="navbar">
    <a class="nav-brand" href="index.html">
      <div class="brand-mark">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="15" stroke="var(--gold)" stroke-width="1.5"/>
          <path d="M16 8v16M8 16h16" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="16" cy="16" r="4" fill="var(--gold)" opacity="0.3"/>
        </svg>
      </div>
      <div class="brand-text">
        <span class="brand-name">MotionCare</span>
        <span class="brand-sub">Physiotherapy Clinic</span>
      </div>
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="index.html"          class="nl" data-page="home">Home</a></li>
      <li><a href="about.html"          class="nl" data-page="about">About</a></li>
      <li><a href="services.html"       class="nl" data-page="services">Services</a></li>
      <li><a href="team.html"           class="nl" data-page="team">Our Team</a></li>
      <li><a href="testimonials.html"   class="nl" data-page="testimonials">Testimonials</a></li>
      <li><a href="contact.html"        class="nl" data-page="contact">Contact</a></li>
    </ul>
    <a class="nav-appt" href="contact.html">Book Appointment</a>
    <button class="hamburger" onclick="toggleMob()" id="ham">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="mob-menu" id="mobMenu">
    <a href="index.html"        onclick="closeMob()">Home</a>
    <a href="about.html"        onclick="closeMob()">About</a>
    <a href="services.html"     onclick="closeMob()">Services</a>
    <a href="team.html"         onclick="closeMob()">Our Team</a>
    <a href="testimonials.html" onclick="closeMob()">Testimonials</a>
    <a href="contact.html"      onclick="closeMob()">Contact</a>
    <a href="contact.html"><button>Book Appointment</button></a>
  </div>`;

  const footerHTML = `
  <footer class="footer">
    <div class="footer-top">
      <div class="ft-brand">
        <div class="ft-logo">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="var(--gold)" stroke-width="1.5"/>
            <path d="M16 8v16M8 16h16" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div><strong>MotionCare</strong><span>Physiotherapy Clinic</span></div>
        </div>
        <p>Patiala's trusted physiotherapy centre — expert care at our clinic or your home.</p>
        <p class="ft-addr">📍 #102 Harinder Nagar near sirhind road<br/>Tripuri town, Patiala, Punjab</p>
      </div>
      <div class="ft-links">
        <h4>Quick Links</h4>
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Services</a>
        <a href="team.html">Our Team</a>
        <a href="testimonials.html">Testimonials</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="ft-services">
        <h4>Services</h4>
        <a href="services.html">Orthopaedic Physio</a>
        <a href="services.html">Sports Rehab</a>
        <a href="services.html">Home Visits</a>
        <a href="services.html">Neurological Physio</a>
        <a href="services.html">Paediatric Physio</a>
        <a href="services.html">Women's Health</a>
      </div>
      <div class="ft-contact">
        <h4>Contact</h4>
        <p>📞 +91 7986821884</p>
        <p>✉️ nischeyphysiotherapy@gmail.com</p>
        <p>🕐 Mon–Sat: 9 AM – 7 PM</p>
        <p>🏠 Home visits: 7 days</p>
        <a href="contact.html"><button class="btn-gold-sm">Book Now</button></a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 MotionCare Physiotherapy Clinic, Patiala. All rights reserved.</p>
      <p>Registered with Indian Association of Physiotherapists (IAP)</p>
    </div>
  </footer>`;

  
  document.body.insertAdjacentHTML('afterbegin', navbarHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
})();
