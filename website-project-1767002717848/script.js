// Universal Audio Control (for all pages)
function setupAudio() {
    const backgroundMusic = document.getElementById('background-music');
    if (backgroundMusic) {
        // Attempt to play music automatically, handle potential browser restrictions
        const playMusic = () => {
            backgroundMusic.volume = 0.4; // Set initial volume
            const playPromise = backgroundMusic.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    // Autoplay started!
                }).catch(error => {
                    // Autoplay was prevented. Show a play button.
                    console.log('Autoplay prevented:', error);
                    showPlayButton();
                });
            }
        };

        const showPlayButton = () => {
            const existingBtn = document.getElementById('music-play-button');
            if (existingBtn) return; // Only add once

            const playButton = document.createElement('button');
            playButton.id = 'music-play-button';
            playButton.textContent = '▶️ Play Music';
            playButton.className = 'fixed bottom-4 right-4 z-50 p-3 rounded-full bg-pink-500 text-white shadow-lg hover:scale-105 transition-transform';
            playButton.onclick = () => {
                backgroundMusic.play();
                playButton.remove(); // Remove button after user interaction
            };
            document.body.appendChild(playButton);
        };

        // Play music on user interaction (if not already playing)
        document.addEventListener('click', playMusic, { once: true });
        document.addEventListener('keydown', playMusic, { once: true });
    }
}

// --- Page-specific logic ---

// index.html (New Year Countdown)
if (window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html')) {
    setupAudio(); // Setup audio for this page

    const countdownText = document.getElementById('countdown-text');
    const newYearMessage = document.getElementById('new-year-message');
    const nextButton = document.getElementById('next-button');
    const fireworksContainer = document.getElementById('fireworks-container');

    // Set the target date for January 1, 2026, 12:00:00 AM
    const targetDate = new Date('January 1, 2026 00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownText.textContent = "Happy New Year!";
            newYearMessage.classList.remove('hidden');
            triggerFireworks();
            localStorage.setItem('hasSeenNewYear', 'true'); // Store that New Year has passed
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownText.innerHTML = `
            ${days}d ${hours}h ${minutes}m ${seconds}s
        `;
    }

    function triggerFireworks() {
        for (let i = 0; i < 50; i++) { // Generate 50 firework particles
            setTimeout(() => {
                createFirework();
            }, i * 100); // Stagger them
        }
        // Keep generating a few more for a longer display
        let fireworkTimer = setInterval(() => {
            if (Date.now() - targetDate > 10000) { // Stop after 10 seconds past New Year
                clearInterval(fireworkTimer);
            } else {
                for (let i = 0; i < 10; i++) {
                    createFirework();
                }
            }
        }, 1000);
    }

    function createFirework() {
        const firework = document.createElement('div');
        firework.classList.add('firework');
        
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight; // Start from bottom
        
        firework.style.left = `${startX}px`;
        firework.style.top = `${startY}px`;
        
        // Random colors
        const colors = ['#FFD700', '#FF6347', '#00BFFF', '#ADFF2F', '#FF1493'];
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random size
        const size = Math.random() * 5 + 3; // 3 to 8px
        firework.style.width = `${size}px`;
        firework.style.height = `${size}px`;

        fireworksContainer.appendChild(firework);

        // Animate the firework
        const endX = startX + (Math.random() - 0.5) * 400; // Spread horizontally
        const endY = Math.random() * (window.innerHeight / 2); // Explode higher

        const keyframes = [
            { opacity: 0, transform: `translate(0px, 0px) scale(0.2)` },
            { opacity: 1, transform: `translate(${endX - startX}px, ${endY - startY}px) scale(1)` },
            { opacity: 0, transform: `translate(${endX - startX}px, ${endY - startY}px) scale(2)`, filter: 'blur(5px)' }
        ];
        const options = {
            duration: 1500 + Math.random() * 500, // 1.5 to 2 seconds
            easing: 'ease-out',
            fill: 'forwards'
        };

        firework.animate(keyframes, options).onfinish = () => {
            firework.remove();
        };
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call to display countdown immediately

    // Check if New Year has already passed (e.g., if page is refreshed after New Year)
    if (localStorage.getItem('hasSeenNewYear') === 'true' && targetDate < new Date().getTime()) {
        clearInterval(countdownInterval);
        countdownText.textContent = "Happy New Year!";
        newYearMessage.classList.remove('hidden');
        // No fireworks on refresh, only on initial hit
    }

    nextButton.addEventListener('click', () => {
        window.location.href = 'cat_popup.html';
    });
}


// cat_popup.html (Cat Interaction)
if (window.location.pathname.endsWith('cat_popup.html')) {
    setupAudio(); // Setup audio for this page

    const catImage = document.getElementById('cat-image');
    const catDialogue = document.getElementById('cat-dialogue');
    const yesButtonCat = document.getElementById('yes-button-cat');
    const noButtonCat = document.getElementById('no-button-cat');
    const catMouth = document.getElementById('cat-mouth');
    const heartExplosionContainer = document.getElementById('heart-explosion');
    const sadMeow = document.getElementById('sad-meow');
    const happyMeow = document.getElementById('happy-meow');

    let noClickCount = parseInt(localStorage.getItem('noClickCountCat') || '0');
    const initialDialogue = "Will you go on a grand adventure with me? 💕";
    const sadCatImage = 'assets/cat-sad.png'; // Placeholder for sad cat image
    const happyCatImage = 'https://i.ibb.co/L95H645/cat-happy.png';

    // Function to animate cat mouth
    function startCatTalking() {
        catMouth.style.animationPlayState = 'running';
        catMouth.style.opacity = '1';
    }

    function stopCatTalking() {
        catMouth.style.animationPlayState = 'paused';
        catMouth.style.opacity = '0';
    }

    // Simulate talking before user interaction
    startCatTalking();
    setTimeout(stopCatTalking, 3000); // Stop after 3 seconds if no immediate interaction

    function createHeart(x, y) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        
        // Randomize direction and distance for explosion
        const dx = (Math.random() - 0.5) * 300;
        const dy = (Math.random() - 0.5) * 300;
        heart.style.setProperty('--dx', `${dx}px`);
        heart.style.setProperty('--dy', `${dy}px`);

        heartExplosionContainer.appendChild(heart);
        heart.addEventListener('animationend', () => heart.remove());
    }

    function triggerHeartExplosion(centerX, centerY) {
        heartExplosionContainer.classList.remove('hidden');
        for (let i = 0; i < 30; i++) {
            const offsetX = (Math.random() - 0.5) * 100;
            const offsetY = (Math.random() - 0.5) * 100;
            createHeart(centerX + offsetX, centerY + offsetY);
        }
        setTimeout(() => heartExplosionContainer.classList.add('hidden'), 1500); // Hide after animation
    }

    yesButtonCat.addEventListener('click', () => {
        stopCatTalking();
        happyMeow.play();
        catImage.src = happyCatImage;
        catDialogue.innerHTML = "Yay! I knew you'd say yes! You're the best! 🥰";
        
        // Get the center of the cat image for heart explosion
        const rect = catImage.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        triggerHeartExplosion(centerX, centerY);

        localStorage.removeItem('noClickCountCat'); // Reset if they finally say yes
        setTimeout(() => {
            window.location.href = 'proposal.html';
        }, 2000); // Go to proposal after a delay
    });

    noButtonCat.addEventListener('click', () => {
        stopCatTalking();
        sadMeow.play();
        noClickCount++;
        localStorage.setItem('noClickCountCat', noClickCount);

        catImage.src = sadCatImage; // Change to a sad cat image
        catImage.classList.add('grayscale'); // Optional: make it grayscale
        
        if (noClickCount === 1) {
            catDialogue.innerHTML = "Oh no... My heart aches a little... Are you sure? 😿";
        } else if (noClickCount === 2) {
            catDialogue.innerHTML = "How u dare! My heart is truly broken! You must say yes! 💔";
            // Force buttons to both be 'Yes'
            noButtonCat.textContent = "Okay, Yes! (I can't resist!) 🥰";
            noButtonCat.classList.remove('from-red-500', 'to-orange-600', 'focus:ring-red-300');
            noButtonCat.classList.add('from-green-400', 'to-teal-500', 'focus:ring-green-300');
            noButtonCat.id = 'yes-button-forced'; // Change ID to differentiate

            // Add new listener for the forced yes button
            document.getElementById('yes-button-forced').addEventListener('click', () => {
                stopCatTalking();
                happyMeow.play();
                catImage.src = happyCatImage;
                catImage.classList.remove('grayscale');
                catDialogue.innerHTML = "Phew! I knew you'd come around! Best decision ever! ❤️";
                 const rect = catImage.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                triggerHeartExplosion(centerX, centerY);
                localStorage.removeItem('noClickCountCat');
                setTimeout(() => {
                    window.location.href = 'proposal.html';
                }, 2000);
            });
        }
    });

    // Reset state on page load for consistency
    window.addEventListener('load', () => {
        catImage.src = happyCatImage;
        catImage.classList.remove('grayscale');
        catDialogue.innerHTML = initialDialogue;
        yesButtonCat.textContent = "Yes, let's! 😊";
        noButtonCat.textContent = "No, thanks. 😟";
        noButtonCat.classList.remove('from-green-400', 'to-teal-500', 'focus:ring-green-300');
        noButtonCat.classList.add('from-red-500', 'to-orange-600', 'focus:ring-red-300');
        noButtonCat.id = 'no-button-cat'; // Restore original ID
        localStorage.setItem('noClickCountCat', '0'); // Reset count on fresh load
    });
}

// proposal.html (Final Proposal)
if (window.location.pathname.endsWith('proposal.html')) {
    setupAudio(); // Setup audio for this page

    const yesButtonProposal = document.getElementById('yes-button-proposal');
    const noButtonProposal = document.getElementById('no-button-proposal');
    const reconsiderMessage = document.getElementById('reconsider-message');

    let noProposalClickCount = 0;

    yesButtonProposal.addEventListener('click', () => {
        window.location.href = 'yes_forever.html';
    });

    noButtonProposal.addEventListener('click', () => {
        noProposalClickCount++;
        if (noProposalClickCount === 1) {
            reconsiderMessage.classList.remove('hidden');
            noButtonProposal.textContent = "Are you really sure...? 😥";
            // After a short delay, hide message and make 'Yes' the only path
            setTimeout(() => {
                reconsiderMessage.classList.add('hidden');
                noButtonProposal.textContent = "Okay, YES! (I just can't!) ❤️"; // Change text to force yes
                noButtonProposal.classList.remove('from-gray-500', 'to-gray-700', 'focus:ring-gray-300');
                noButtonProposal.classList.add('from-purple-500', 'to-pink-600', 'focus:ring-purple-300');
                // Make this button now navigate to yes_forever.html
                noButtonProposal.onclick = () => {
                    window.location.href = 'yes_forever.html';
                };
            }, 3000); // 3 seconds to reconsider
        } else {
            // If they click 'No' again after it turned into a 'Yes' button
            window.location.href = 'yes_forever.html';
        }
    });
}


// yes_forever.html (Proposal Accepted)
if (window.location.pathname.endsWith('yes_forever.html')) {
    setupAudio(); // Setup audio for this page

    const firecrackerVideoContainer = document.getElementById('firecracker-video-container');
    const firecrackerVideo = document.getElementById('firecracker-video');

    // Ensure the video plays and is visible
    if (firecrackerVideo) {
        firecrackerVideo.play().catch(error => {
            console.log("Video autoplay prevented:", error);
            // Fallback for browsers that block autoplay:
            // Could add a button to play video or just rely on CSS background
        });
        firecrackerVideoContainer.classList.add('active'); // Activate CSS transition
    }
}


// Assets Preloading (Optional, but good for user experience)
document.addEventListener('DOMContentLoaded', () => {
    const assetsToPreload = [
        'assets/romantic_bg1.jpg',
        'assets/romantic_bg2.jpg',
        'assets/romantic_bg3.jpg',
        'assets/romantic_bg4.jpg',
        'assets/proposal_ring.png',
        'assets/firecracker_video.mp4',
        'assets/romantic_bg_music.mp3',
        'assets/cat_popup_music.mp3',
        'assets/romantic_proposal_music.mp3',
        'assets/celebration_music.mp3',
        'assets/cat-sad.png', // If you create a sad cat image
        'assets/sad_meow.mp3',
        'assets/happy_meow.mp3',
        'https://i.ibb.co/L95H645/cat-happy.png'
    ];

    assetsToPreload.forEach(asset => {
        if (asset.endsWith('.jpg') || asset.endsWith('.png') || asset.includes('ibb.co')) {
            const img = new Image();
            img.src = asset;
        } else if (asset.endsWith('.mp3')) {
            const audio = new Audio();
            audio.src = asset;
            audio.load();
        } else if (asset.endsWith('.mp4')) {
            // For videos, can create a video element and load it
            const video = document.createElement('video');
            video.src = asset;
            video.preload = 'auto'; // Or 'metadata'
            video.load();
        }
    });
});