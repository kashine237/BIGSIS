// ===== PASSWORD MANAGEMENT =====
const PASSWORD = "SISTER"; // Change this to your desired password

// ===== DOM Elements =====
const loginContainer = document.getElementById('loginContainer');
const birthdayContainer = document.getElementById('birthdayContainer');
const passwordInput = document.getElementById('passwordInput');
const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');
const togglePassword = document.getElementById('togglePassword');
const songBtn = document.getElementById('songBtn');
const showSpeechBtn = document.getElementById('showSpeechBtn');
const birthdaySong = document.getElementById('birthdaySong');
const speechModal = document.getElementById('speechModal');
const closeBtn = document.querySelector('.close-btn');
const closeSpeechBtn = document.querySelector('.close-speech-btn');
const toggleLights = document.getElementById('toggleLights');
const confettiContainer = document.getElementById('confetti');

let isSongPlaying = false;
let lightsOn = false;

// ===== PASSWORD FUNCTIONALITY =====
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredPassword = passwordInput.value.toUpperCase();
    
    if (enteredPassword === PASSWORD) {
        errorMsg.textContent = '';
        unlockSurprise();
    } else {
        errorMsg.textContent = '❌ Wrong password! Try again.';
        passwordInput.value = '';
        passwordInput.focus();
        shakeElement(loginForm);
    }
});

togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePassword.innerHTML = type === 'password' 
        ? '<i class="fas fa-eye"></i>' 
        : '<i class="fas fa-eye-slash"></i>';
});

// ===== UNLOCK SURPRISE =====
function unlockSurprise() {
    loginContainer.classList.remove('active');
    setTimeout(() => {
        createConfetti();
        playConfetti();
    }, 500);
}

// ===== BIRTHDAY SONG =====
songBtn.addEventListener('click', () => {
    if (isSongPlaying) {
        birthdaySong.pause();
        songBtn.innerHTML = '<i class="fas fa-music"></i> Play Birthday Song';
        isSongPlaying = false;
    } else {
        birthdaySong.play();
        songBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Song';
        isSongPlaying = true;
        playConfetti();
    }
});

birthdaySong.addEventListener('ended', () => {
    isSongPlaying = false;
    songBtn.innerHTML = '<i class="fas fa-music"></i> Play Birthday Song';
});

// ===== FAMILY SPEECH MODAL =====
showSpeechBtn.addEventListener('click', () => {
    speechModal.classList.add('show');
});

closeBtn.addEventListener('click', () => {
    speechModal.classList.remove('show');
});

closeSpeechBtn.addEventListener('click', () => {
    speechModal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === speechModal) {
        speechModal.classList.remove('show');
    }
});

// ===== BIRTHDAY LIGHTS =====
toggleLights.addEventListener('click', () => {
    lightsOn = !lightsOn;
    document.body.classList.toggle('birthday-lights');
    
    if (lightsOn) {
        toggleLights.innerHTML = '<i class="fas fa-lightbulb"></i> Birthday Lights ON';
        toggleLights.style.opacity = '1';
    } else {
        toggleLights.innerHTML = '<i class="fas fa-lightbulb"></i> Birthday Lights';
        toggleLights.style.opacity = '0.7';
    }
});

// ===== CONFETTI ANIMATION =====
function createConfetti() {
    const colors = ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#667eea', '#764ba2', '#FFD700', '#FFB347'];
    const shapes = ['●', '■', '▲', '★', '❤', '🎉', '🎊', '✨'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
        confetti.style.opacity = Math.random() * 0.7 + 0.3;
        confetti.style.animationDuration = Math.random() * 2 + 2 + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        confettiContainer.appendChild(confetti);
    }
}

function playConfetti() {
    setTimeout(() => {
        confettiContainer.innerHTML = '';
        createConfetti();
    }, 500);
}

// ===== AGE DISPLAY =====
function updateAge() {
    // Change the birth date here (YYYY, MM, DD)
    const birthDate = new Date(1994, 0, 1); // Example: January 1, 1994
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    document.getElementById('ageDisplay').textContent = age + ' 🎂';
}

// ===== UTILITY FUNCTIONS =====
function shakeElement(element) {
    element.style.animation = 'none';
    setTimeout(() => {
        element.style.animation = 'shake 0.5s ease';
    }, 10);
}

// ===== LOAD CUSTOM IMAGE =====
function loadCustomImage(imageUrl) {
    const img = document.getElementById('birthdayPhoto');
    img.src = imageUrl;
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    updateAge();
    
    // Optional: Uncomment the line below and add your image URL
    // loadCustomImage('https://your-image-url.com/image.jpg');
});

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        speechModal.classList.remove('show');
    }
});

// ===== TOUCH SUPPORT =====
document.addEventListener('touchstart', function() {}, false);

// Make functions available globally for custom modifications
window.loadCustomImage = loadCustomImage;
window.updateAge = updateAge;