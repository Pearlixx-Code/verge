const googleBtn = document.getElementById('googleBtn');
const goodnewsBtn = document.getElementById('goodnewsBtn');
const addWebsiteBtn = document.getElementById('addWebsiteBtn');


googleBtn.addEventListener('click', () => {
    window.location.href = "https://www.google.com";
});

goodnewsBtn.addEventListener('click', () => {
    window.location.href = "https://odd-fog-3a82.lglukas907.workers.dev/web/goodnews/";
});

addWebsiteBtn.addEventListener('click', () => {
    modal.style.display = "block";
});