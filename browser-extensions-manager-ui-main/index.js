console.log("Extension Manager loaded");

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.Extension').forEach(el => {
        el.setAttribute('data-active', 'true');
    });
    showAll();
});

function toggleMode() {
    document.body.classList.toggle('light-mode');
    const isLightMode = document.body.classList.contains('light-mode');
    const icon = document.getElementById('mode');
    icon.src = isLightMode ? './assets/images/icon-moon.svg' : './assets/images/icon-sun.svg';
    icon.alt = isLightMode ? 'Dark Mode Toggle Icon' : 'Light Mode Toggle Icon';
    document.getElementById('logo').src = isLightMode ? './assets/images/logoLight.svg' : './assets/images/logo.svg';
    const selectedFilter = ['all', 'active', 'inactive'].find(id => {
        return document.getElementById(id).style.backgroundColor !== '';
    });
    if (selectedFilter) {
        updateFilterHighlight(selectedFilter);
    }



}
function remove(el) {
    if (confirm("Are you sure you want to remove this extension?")) {
        el.classList.add("removed");
        el.style.display = "none";
    }
}

function toggleActive(inputEl) {
    const extensionCard = inputEl.closest('.Extension');
    const isActive = inputEl.checked;
    extensionCard.setAttribute('data-active', inputEl.checked ? 'true' : 'false');
    
    const currentFilter = ['all', 'active', 'inactive'].find(id => {
        return document.getElementById(id).style.backgroundColor !== '';
    });

    if (currentFilter === 'active' && !isActive) {
        extensionCard.style.display = "none";
    } else if (currentFilter === 'inactive' && isActive) {
        extensionCard.style.display = "none";
    } else if (currentFilter !== 'all') {
        extensionCard.style.display = "flex";
    }
    updateFilterHighlight(currentFilter);



}

function updateFilterHighlight(selectedId) {
    const isLightMode = document.body.classList.contains('light-mode');
    const highlightColor = isLightMode ? 'rgb(255, 38, 38)' : 'rgb(255, 78, 78)';
    ['all', 'active', 'inactive'].forEach(id => {
        document.getElementById(id).style.backgroundColor = id === selectedId ? highlightColor : '';
    });
}

function showAll() {
    updateFilterHighlight('all');
    [...document.getElementsByClassName("Extension")].forEach(ext => {
        ext.style.display = ext.classList.contains("removed") ? "none" : "flex";
    });
}

function showActive() {
    updateFilterHighlight('active');
    [...document.getElementsByClassName("Extension")].forEach(ext => {
        ext.style.display = (ext.classList.contains("removed") || ext.getAttribute('data-active') !== 'true') ? "none" : "flex";
    });
}

function showInactive() {
    updateFilterHighlight('inactive');
    [...document.getElementsByClassName("Extension")].forEach(ext => {
        ext.style.display = (ext.classList.contains("removed") || ext.getAttribute('data-active') !== 'false') ? "none" : "flex";
    });
}




