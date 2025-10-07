
const drums = document.querySelectorAll('.drum');

function playSound(key) {

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();


    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    switch(key) {
        case 'w': 
            oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5);
            filter.type = 'lowpass';
            filter.frequency.value = 800;
            break;
            
        case 'a':
            oscillator.frequency.setValueAtTime(180, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(60, audioContext.currentTime + 0.4);
            filter.type = 'lowpass';
            filter.frequency.value = 900;
            break;
            
        case 's': 
            oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(80, audioContext.currentTime + 0.35);
            filter.type = 'lowpass';
            filter.frequency.value = 1000;
            break;
            
        case 'd':
            oscillator.frequency.setValueAtTime(280, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3);
            filter.type = 'lowpass';
            filter.frequency.value = 1100;
            break;
            
        case 'j': 
            oscillator.type = 'triangle';
            oscillator.frequency.value = 100;
            filter.type = 'highpass';
            filter.frequency.value = 1000;
            break;
            
        case 'k': 
            oscillator.type = 'sawtooth';
            oscillator.frequency.value = 250;
            filter.type = 'highpass';
            filter.frequency.value = 2000;
            break;
            
        case 'l': 
            oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(20, audioContext.currentTime + 0.5);
            filter.type = 'lowpass';
            filter.frequency.value = 200;
            break;
            
        default:
            return; 
    }
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

function addAnimation(element) {
    element.classList.add('playing');
    setTimeout(() => {
        element.classList.remove('playing');
    }, 100);
}
drums.forEach(drum => {
    drum.addEventListener('click', function() {
        const key = this.getAttribute('data-key');
        playSound(key);
        addAnimation(this);
    });
});
document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    const drum = document.querySelector(`.drum[data-key="${key}"]`);
    
    if (drum) {
        playSound(key);
        addAnimation(drum);
    }
});
console.log('🥁 Drum Kit đã sẵn sàng! Nhấn các phím w, a, s, d, j, k, l để chơi.');