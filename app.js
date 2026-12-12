const googleBtn = document.getElementById('googleBtn');
const goodnewsBtn = document.getElementById('goodnewsBtn');
const addWebsiteBtn = document.getElementById('addWebsiteBtn');
const addWebsiteForm = document.getElementById('addWebsiteForm');
const cancelWebsiteBtn = document.getElementById('cancelWebsiteBtn');
const addWebsiteConfirmBtn = document.getElementById('addWebsiteConfirmBtn');
const websiteOptionsBtn = document.querySelectorAll('.optionsBtn');
const editModal = document.querySelector('.editWebsiteModal');
const cancelEditBtn = editModal.querySelector('.cancelEditWebsiteBtn');
const saveEditBtn = editModal.querySelector('.saveEditWebsiteBtn');
let currentWebsiteItem = null;




googleBtn.addEventListener('click', () => {
    window.location.href = "https://www.google.com";
});

goodnewsBtn.addEventListener('click', () => {
    window.location.href = "https://odd-fog-3a82.lglukas907.workers.dev/web/goodnews/";
});

addWebsiteBtn.addEventListener('click', () => {
    const modal = document.getElementById('addWebsiteModal');
    modal.style.display = 'block';
});
cancelWebsiteBtn.addEventListener('click', () => {
    const modal = document.getElementById('addWebsiteModal');
    modal.style.display = 'none';
});
addWebsiteConfirmBtn.addEventListener('click', (event) => {
    const websiteName = document.getElementById('websiteNameInput').value;
    const modal = document.getElementById('addWebsiteModal');
    const websiteLink = document.getElementById('websiteUrlInput').value;

    let websiteUrl;

    if (websiteLink.startsWith("https://")) {
        websiteUrl = websiteLink;
    }
    else {
        websiteUrl = `https://${websiteLink}`;
    }
    

    event.preventDefault();
    if (websiteName && websiteLink) {
        const newWebsite = document.createElement('a');
        const websitesContainer = document.getElementById('websites');
        const firstLetter = websiteName.charAt(0).toLowerCase();

        newWebsite.href = websiteUrl;
        newWebsite.target = '_blank';
        newWebsite.rel = 'noopener noreferrer';
        
        newWebsite.innerHTML = `
            <div class="websiteIcons">
              <div class="websiteIcon">
                <p class="websiteIconText">${firstLetter}</p>
              </div>
              <div class="websiteActions">
                <svg class="websiteActionIcon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Favorit">
                  <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
                </svg>
                <div class="optionsDropdown">
                  <svg class="websiteActionIcon optionsBtn" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" role="img" aria-label="Weitere Optionen">
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                  </svg>
                  <div class="optionsDropdownContent">
                    <button type="button" class="editBtn">Bearbeiten</button>
                    <button type="button" class="deleteBtn">Löschen</button>
                  </div>
                </div>
              </div>
            </div>
            <h3 class="websiteName">${websiteName}</h3>
            <p class="websiteUrl">${websiteUrl}</p>
        `;
        
        websitesContainer.appendChild(newWebsite);
        newWebsite.classList.add('websiteItem');

        addWebsiteForm.reset();
        modal.style.display = 'none';
    }
});




websiteOptionsBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const websiteItem = event.target.closest('.websiteItem');
    const optionsContent = websiteItem.querySelector('.optionsDropdownContent');
    optionsContent.style.display = 'flex';


    const editBtn = optionsContent.querySelector('.editBtn');
    const deleteBtn = optionsContent.querySelector('.deleteBtn');

    editBtn.addEventListener('click', (event) => {
        event.preventDefault();
        const websiteName = websiteItem.querySelector('.websiteName').textContent;
        const websiteUrl = websiteItem.querySelector('.websiteUrl').textContent;
        const editModal = document.querySelector('.editWebsiteModal');

        currentWebsiteItem = websiteItem;

        editModal.style.display = 'block';
        optionsContent.style.display = 'none';
    });
    deleteBtn.addEventListener('click', (event) => {
        event.preventDefault();
        websiteItem.remove();
    });
});

cancelEditBtn.addEventListener('click', () => {
    editModal.style.display = 'none';
});

saveEditBtn.addEventListener('click', (event) => {
    event.preventDefault();

    const newWebsiteName = editModal.querySelector('.editWebsiteNameInput').value;
    const newWebsiteUrl = editModal.querySelector('.editWebsiteUrlInput').value;
    const newWebsiteUrlWithProtocol = `https://${newWebsiteUrl}`;

    const oldWebsiteName = currentWebsiteItem.querySelector('.websiteName');
    const oldWebsiteUrl = currentWebsiteItem.querySelector('.websiteUrl');

    console.log("Old name:", oldWebsiteName.textContent);
    console.log("Old URL:", oldWebsiteUrl.textContent);

    console.log("New name:", newWebsiteName);
    console.log("New URL:", newWebsiteUrl);

    if (newWebsiteName && newWebsiteUrl) {
        oldWebsiteName.textContent = newWebsiteName;
        oldWebsiteUrl.textContent = newWebsiteUrlWithProtocol;
        
        currentWebsiteItem.href = newWebsiteUrlWithProtocol;
        editModal.style.display = 'none';
    }
    
});