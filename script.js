// JavaScript Logic for LUXE & CUTS Salon Website

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Open Service Modal (Pricing & Details)
function openServiceModal(title, price, time, desc, imgSrc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalTime').innerText = time;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalImg').src = imgSrc;
    
    document.getElementById('serviceModal').style.display = 'flex';
}

// Open Policy & Info Modals
function openPolicyModal(type) {
    let title = "";
    let content = "";

    if (type === 'privacy') {
        title = "Privacy Policy";
        content = "<p>LUXE & CUTS aapke personal data ki poori suraksha karta hai. Hum aapka phone number aur name sirf appointment confirmation aur exclusive salon offers ke liye use karte hain. Aapka data kisi 3rd party ko share nahi kiya jata.</p>";
    } else if (type === 'disclaimer') {
        title = "Disclaimer";
        content = "<p>Prices subject to change according to hair length and density. Agar aapko koi specific skin condition ya hair treatment allergy hai, toh please technician ko consultation ke waqt zaroor batayein.</p>";
    } else if (type === 'terms') {
        title = "Terms & Conditions";
        content = "<p>1. Please arrive 10 minutes prior to your scheduled time.<br>2. Late arrivals may result in reduced treatment duration.<br>3. Cancellations should be informed 2 hours in advance.</p>";
    } else if (type === 'about_full') {
        title = "About LUXE & CUTS";
        content = "<p>Established in 2016, LUXE & CUTS has grown into a premiere salon lounge providing luxury hair, skin, and bridal treatments with world-class products and certified experts.</p>";
    }

    document.getElementById('policyTitle').innerText = title;
    document.getElementById('policyContent').innerHTML = content;
    document.getElementById('policyModal').style.display = 'flex';
}

// Close Modal Function
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal on click outside content box
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Booking Form Handler
function handleBooking(e) {
    e.preventDefault();
    alert('Thank you! Aapka booking request receive ho gaya hai. Hamari team jaldi hi aapko call/WhatsApp par confirm karegi.');
    e.target.reset();
}