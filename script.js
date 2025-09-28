// Configuration FEMUTO
const FUNDRAISING_GOAL = 10000000; // 10 millions FCFA
const DB_NAME = "femuto_donations_db";
let currentLanguage = 'fr';
let selectedAmount = 0;

// Initialiser la base de données
function initDatabase() {
    if (!localStorage.getItem(DB_NAME)) {
        const db = {
            donations: [],
            settings: {
                minDonation: 100,
                goal: FUNDRAISING_GOAL
            }
        };
        localStorage.setItem(DB_NAME, JSON.stringify(db));
    }
    updateDonationCounter();
}

// Obtenir la base de données
function getDatabase() {
    return JSON.parse(localStorage.getItem(DB_NAME));
}

// Sauvegarder la base de données
function saveDatabase(db) {
    localStorage.setItem(DB_NAME, JSON.stringify(db));
}

// Compte à rebours
function updateCountdown() {
    const targetDate = new Date('2025-10-29');
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
        document.querySelector('.countdown-container').innerHTML = '<p style="color: white; font-size: 24px;">Le festival a commencé!</p>';
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Compteur de dons
function updateDonationCounter() {
    const db = getDatabase();
    const totalRaised = db.donations.reduce((sum, donation) => sum + donation.amount, 0);
    const progress = (totalRaised / FUNDRAISING_GOAL) * 100;
    
    document.getElementById('amountRaised').textContent = totalRaised.toLocaleString() + ' FCFA';
    document.getElementById('progressFill').style.width = Math.min(progress, 100) + '%';
}

// Menu mobile
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Changer l'icône
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Fermer le menu en cliquant sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });
    }
}

// Gestion de la vidéo
function setupVideo() {
    const video = document.getElementById('maVideo');
    if (video) {
        // La vidéo se lancera manuellement avec les contrôles natifs
        video.controls = true;
    }
}

// Navigation fluide
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Fermer la modal de confirmation
function closeConfirmationModal() {
    document.getElementById('confirmationModal').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Optimisation du chargement des images
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Si l'image a échoué à charger, utiliser un placeholder
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/400x300/006a4e/ffffff?text=FEMUTO';
            this.alt = 'Image FEMUTO - Festival de Musique du Togo';
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initDatabase();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    setupMobileMenu();
    setupVideo();
    setupSmoothScrolling();
    optimizeImages();
    
    console.log('FEMUTO 2025 - Site initialisé avec succès');
});

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    const navLinks = document.getElementById('navLinks');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (window.innerWidth >= 768 && navLinks) {
        navLinks.classList.remove('active');
        if (mobileMenuBtn) {
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        }
    }
});