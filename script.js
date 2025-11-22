// RythmBox Festival JavaScript

// Artist data for the lineup
const artists = [
    {
        name: "Electric Dreams",
        image: "https://picsum.photos/300/200?random=1",
        day: "friday",
        genre: "electronic",
        stage: "Main Stage"
    },
    {
        name: "Neon Pulse",
        image: "https://picsum.photos/300/200?random=2",
        day: "friday",
        genre: "electronic",
        stage: "Dance Tent"
    },
    {
        name: "Rock Revolution",
        image: "https://picsum.photos/300/200?random=3",
        day: "saturday",
        genre: "rock",
        stage: "Main Stage"
    },
    {
        name: "Thunder Strike",
        image: "https://picsum.photos/300/200?random=4",
        day: "saturday",
        genre: "rock",
        stage: "Rock Arena"
    },
    {
        name: "Hip Hop Kings",
        image: "https://picsum.photos/300/200?random=5",
        day: "sunday",
        genre: "hip-hop",
        stage: "Urban Stage"
    },
    {
        name: "Beat Masters",
        image: "https://picsum.photos/300/200?random=6",
        day: "sunday",
        genre: "hip-hop",
        stage: "Main Stage"
    },
    {
        name: "Indie Vibes",
        image: "https://picsum.photos/300/200?random=7",
        day: "friday",
        genre: "indie",
        stage: "Acoustic Tent"
    },
    {
        name: "Folk Stories",
        image: "https://picsum.photos/300/200?random=8",
        day: "saturday",
        genre: "indie",
        stage: "Acoustic Tent"
    },
    {
        name: "Digital Waves",
        image: "https://picsum.photos/300/200?random=9",
        day: "sunday",
        genre: "electronic",
        stage: "Dance Tent"
    },
    {
        name: "Bass Drop",
        image: "https://picsum.photos/300/200?random=10",
        day: "friday",
        genre: "electronic",
        stage: "Bass Arena"
    },
    {
        name: "Guitar Legends",
        image: "https://picsum.photos/300/200?random=11",
        day: "saturday",
        genre: "rock",
        stage: "Main Stage"
    },
    {
        name: "Urban Flow",
        image: "https://picsum.photos/300/200?random=12",
        day: "friday",
        genre: "hip-hop",
        stage: "Urban Stage"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeArtistGrid();
    initializeFilters();
    initializeScrollAnimations();
    initializeSmoothScrolling();
    initializeVideoControls();
});

// Initialize artist grid
function initializeArtistGrid() {
    const artistGrid = document.getElementById('artistGrid');
    if (!artistGrid) return;

    displayArtists(artists);
}

// Display artists in the grid
function displayArtists(artistsToShow) {
    const artistGrid = document.getElementById('artistGrid');
    if (!artistGrid) return;

    artistGrid.innerHTML = '';

    artistsToShow.forEach((artist, index) => {
        const artistCard = createArtistCard(artist, index);
        artistGrid.appendChild(artistCard);
    });

    // Add fade-in animation
    setTimeout(() => {
        const cards = artistGrid.querySelectorAll('.artist-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in', 'visible');
            }, index * 100);
        });
    }, 100);
}

// Create individual artist card
function createArtistCard(artist, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';

    const card = document.createElement('div');
    card.className = 'artist-card fade-in';
    card.setAttribute('data-day', artist.day);
    card.setAttribute('data-genre', artist.genre);

    card.innerHTML = `
        <img src="${artist.image}" alt="${artist.name}" class="artist-image">
        <h4 class="artist-name">${artist.name}</h4>
        <p class="artist-day">${formatDay(artist.day)} • ${artist.stage}</p>
        <p class="artist-genre">${formatGenre(artist.genre)}</p>
    `;

    // Add click event for artist details (could be expanded)
    card.addEventListener('click', function() {
        showArtistDetails(artist);
    });

    col.appendChild(card);
    return col;
}

// Format day for display
function formatDay(day) {
    const dayMap = {
        'friday': 'Friday',
        'saturday': 'Saturday',
        'sunday': 'Sunday'
    };
    return dayMap[day] || day;
}

// Format genre for display
function formatGenre(genre) {
    const genreMap = {
        'electronic': 'Electronic',
        'rock': 'Rock',
        'hip-hop': 'Hip-Hop',
        'indie': 'Indie'
    };
    return genreMap[genre] || genre;
}

// Initialize filters
function initializeFilters() {
    const dayFilter = document.getElementById('dayFilter');
    const genreFilter = document.getElementById('genreFilter');

    if (dayFilter) {
        dayFilter.addEventListener('change', filterArtists);
    }

    if (genreFilter) {
        genreFilter.addEventListener('change', filterArtists);
    }
}

// Filter artists based on selected criteria
function filterArtists() {
    const dayFilter = document.getElementById('dayFilter');
    const genreFilter = document.getElementById('genreFilter');

    if (!dayFilter || !genreFilter) return;

    const selectedDay = dayFilter.value;
    const selectedGenre = genreFilter.value;

    let filteredArtists = artists;

    if (selectedDay !== 'all') {
        filteredArtists = filteredArtists.filter(artist => artist.day === selectedDay);
    }

    if (selectedGenre !== 'all') {
        filteredArtists = filteredArtists.filter(artist => artist.genre === selectedGenre);
    }

    displayArtists(filteredArtists);
}

// Show artist details (placeholder for future modal)
function showArtistDetails(artist) {
    // This could be expanded to show a modal with more details
    console.log('Artist details:', artist);
    
    // Simple alert for now - could be replaced with a modal
    alert(`${artist.name}\nDay: ${formatDay(artist.day)}\nGenre: ${formatGenre(artist.genre)}\nStage: ${artist.stage}`);
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Observe section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('fade-in');
        observer.observe(title);
    });

    // Observe experience cards
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe ticket cards
    const ticketCards = document.querySelectorAll('.ticket-card');
    ticketCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
}

// Initialize smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offsetTop = targetElement.offsetTop - headerHeight - topBarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize video controls
function initializeVideoControls() {
    const heroVideo = document.querySelector('.hero video');
    
    if (heroVideo) {
        // Ensure video plays on mobile devices
        heroVideo.addEventListener('loadeddata', function() {
            this.play().catch(e => {
                console.log('Video autoplay failed:', e);
            });
        });

        // Pause video when not in viewport to save resources
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play().catch(e => console.log('Video play failed:', e));
                } else {
                    heroVideo.pause();
                }
            });
        }, { threshold: 0.5 });

        videoObserver.observe(heroVideo);
    }
}

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add dynamic counter animation for ticket prices
function animateCounters() {
    const counters = document.querySelectorAll('.ticket-price');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace('$', ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = `$${Math.floor(current)}`;
        }, 16);
    });
}

// Initialize counter animation when tickets section is visible
const ticketsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            ticketsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const ticketsSection = document.querySelector('.tickets-section');
if (ticketsSection) {
    ticketsObserver.observe(ticketsSection);
}

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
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
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadedStyle);
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to close any open modals (future feature)
    if (e.key === 'Escape') {
        // Close modals logic here
    }
    
    // Enter key on filter selects
    if (e.key === 'Enter' && (e.target.classList.contains('form-select'))) {
        filterArtists();
    }
});

// Add touch support for mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Add touch-specific styles
    const touchStyle = document.createElement('style');
    touchStyle.textContent = `
        .touch-device .artist-card:hover {
            transform: none;
        }
        
        .touch-device .btn:hover {
            transform: none;
        }
        
        .touch-device .experience-card:hover {
            transform: none;
        }
        
        .touch-device .ticket-card:hover {
            transform: none;
        }
    `;
    document.head.appendChild(touchStyle);
}
