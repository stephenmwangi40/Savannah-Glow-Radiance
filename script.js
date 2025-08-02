// Smooth Scrolling for Nav Links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Load theme from localStorage
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// Promotions Pop-up
const promoModal = document.querySelector('.promo-modal');
const closePromo = document.querySelector('.close-promo');

window.addEventListener('load', () => {
    if (!localStorage.getItem('promoSeen')) {
        promoModal.style.display = 'flex';
        localStorage.setItem('promoSeen', 'true');
    }
});

closePromo.addEventListener('click', () => {
    promoModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === promoModal) {
        promoModal.style.display = 'none';
    }
});

// Booking Modal
const modal = document.querySelector('.modal');
const bookNowBtn = document.querySelector('.book-now');
const closeModal = document.querySelector('.close-modal');

bookNowBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const booking = {
        name: formData.get('name'),
        email: formData.get('email'),
        service: formData.get('service'),
        date: formData.get('date'),
        time: formData.get('time'),
        timestamp: new Date().toISOString()
    };

    // Save booking to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert('Thank you for booking with Savannah Glow! We will confirm your appointment soon.');
    modal.style.display = 'none';
    updateBookingHistory();
});

// User Account Modal
const accountModal = document.querySelector('.account-modal');
const userAccountBtn = document.querySelector('.user-account');
const closeAccount = document.querySelector('.close-account');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginSection = document.querySelector('.login-form');
const registerSection = document.querySelector('.register-form');
const accountDashboard = document.querySelector('.account-dashboard');
const switchToRegister = document.querySelector('.switch-to-register');
const switchToLogin = document.querySelector('.switch-to-login');
const logoutBtn = document.querySelector('.logout-btn');
const userNameDisplay = document.getElementById('user-name');
const bookingHistory = document.getElementById('booking-history');

userAccountBtn.addEventListener('click', () => {
    accountModal.style.display = 'flex';
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn) {
        showDashboard();
    } else {
        loginSection.style.display = 'block';
        registerSection.style.display = 'none';
        accountDashboard.style.display = 'none';
    }
});

closeAccount.addEventListener('click', () => {
    accountModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === accountModal) {
        accountModal.style.display = 'none';
    }
});

switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    loginSection.style.display = 'block';
    registerSection.style.display = 'none';
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(loginForm);
    const email = formData.get('email');
    const password = formData.get('password');
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard();
    } else {
        alert('Invalid email or password.');
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(registerForm);
    const user = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password')
    };

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === user.email)) {
        alert('Email already registered.');
        return;
    }

    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    showDashboard();
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    loginSection.style.display = 'block';
    registerSection.style.display = 'none';
    accountDashboard.style.display = 'none';
});

function showDashboard() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    userNameDisplay.textContent = user.name;
    loginSection.style.display = 'none';
    registerSection.style.display = 'none';
    accountDashboard.style.display = 'block';
    updateBookingHistory();
}

function updateBookingHistory() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;

    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const userBookings = bookings.filter(b => b.email === user.email);
    bookingHistory.innerHTML = userBookings.length > 0
        ? userBookings.map(b => `<li>${b.service} on ${b.date} at ${b.time}</li>`).join('')
        : '<li>No bookings yet.</li>';
}

// Testimonials Carousel
const carouselItems = document.querySelectorAll('.carousel-item');
let currentItem = 0;

function showItem(index) {
    carouselItems.forEach(item => item.classList.remove('active'));
    carouselItems[index].classList.add('active');
}

document.querySelector('.next').addEventListener('click', () => {
    currentItem = (currentItem + 1) % carouselItems.length;
    showItem(currentItem);
});

document.querySelector('.prev').addEventListener('click', () => {
    currentItem = (currentItem - 1 + carouselItems.length) % carouselItems.length;
    showItem(currentItem);
});

setInterval(() => {
    currentItem = (currentItem + 1) % carouselItems.length;
    showItem(currentItem);
}, 5000);

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        lightboxImg.src = item.src;
        lightbox.style.display = 'flex';
    });
});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// Before/After Slider
const beforeAfterSlider = document.getElementById('before-after-slider');
const afterImg = document.querySelector('.after-img');

beforeAfterSlider.addEventListener('input', () => {
    const value = beforeAfterSlider.value;
    afterImg.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
});

// Service Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        serviceCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Service Reviews
const reviewForms = document.querySelectorAll('.review-form');
reviewForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const reviewText = form.querySelector('input').value;
        const rating = form.querySelector('select').value;
        const reviewsDiv = form.parentElement;
        const newReview = document.createElement('p');
        newReview.textContent = `"${reviewText}" - Anonymous (${rating}/5)`;
        reviewsDiv.insertBefore(newReview, form);
        form.reset();
    });
});

// Pricing Calculator
const checkboxes = document.querySelectorAll('.pricing-calculator input[type="checkbox"]');
const totalPriceElement = document.getElementById('total-price');
const bookSelectedBtn = document.getElementById('book-selected');

function updateTotalPrice() {
    let total = 0;
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            total += parseInt(checkbox.value);
        }
    });
    totalPriceElement.textContent = `KSh ${total.toLocaleString()}`;
}

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateTotalPrice);
});

bookSelectedBtn.addEventListener('click', () => {
    const selectedServices = Array.from(checkboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.getAttribute('data-name'));
    
    if (selectedServices.length > 0) {
        alert(`You've selected: ${selectedServices.join(', ')}. Proceeding to booking...`);
        modal.style.display = 'flex';
    } else {
        alert('Please select at least one service to book.');
    }
});

// Live Chat Widget
const chatToggle = document.querySelector('.chat-toggle');
const chatBox = document.querySelector('.chat-box');
const closeChat = document.querySelector('.close-chat');
const chatInput = document.querySelector('.chat-input input');
const sendMessage = document.querySelector('.chat-input button');
const chatBody = document.querySelector('.chat-body');

chatToggle.addEventListener('click', () => {
    chatBox.style.display = chatBox.style.display === 'block' ? 'none' : 'block';
});

closeChat.addEventListener('click', () => {
    chatBox.style.display = 'none';
});

sendMessage.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
        const messageElement = document.createElement('p');
        messageElement.textContent = `You: ${message}`;
        chatBody.appendChild(messageElement);
        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            const replyElement = document.createElement('p');
            replyElement.textContent = `Savannah Glow: Thanks for reaching out! How can we assist you today?`;
            chatBody.appendChild(replyElement);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);
    }
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage.click();
    }
});

// Scroll to Top Button
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Newsletter Subscription
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.querySelector('#newsletter-form input').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailRegex.test(email)) {
        alert('Thank you for subscribing to Savannah Glow! Stay tuned for updates.');
        document.querySelector('#newsletter-form').reset();
    } else {
        alert('Please enter a valid email address.');
    }
});