const startSpeechButton = document.getElementById('start-chalamet');
const statusElement = document.getElementById('status');
const soundEffect = document.getElementById('esdeekid');


window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (window.SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; 
    recognition.interimResults = false; 
    recognition.maxAlternatives = 1;

    
    startSpeechButton.addEventListener('click', () => {
        recognition.start();
        statusElement.textContent = 'Locking In Without Odessa AZion..';
    });

    
    recognition.addEventListener('result', (event) => {
        const last = event.results.length - 1;
        const spokenText = event.results[last][0].transcript;
        console.log('Speech Received: ' + spokenText);
        statusElement.textContent = `Heard: "${spokenText}". Becoming Chalamet`;
  if (spokenText.includes("Marty Supreme")) {
            console.log("Phrase detected!");
        }
        soundEffect.play().catch(error => {
            console.error('Audio playback failed:', error);
        });
    });

    recognition.addEventListener('end', () => {
        statusElement.textContent = 'Timmy Is Playing Ping Pong...';
    });

    recognition.addEventListener('error', (event) => {
        statusElement.textContent = 'Error: ' + event.error;
    });

} else {
    statusElement.textContent = 'Speech Recognition not supported in this browser.';
}