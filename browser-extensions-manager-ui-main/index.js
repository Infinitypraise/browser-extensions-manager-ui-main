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
}

// Remove an extension card when called (pass the element to remove)
function remove(el) {
    if (confirm("Are you sure you want to remove this extension?")) {
        el.classList.add("removed");
        el.style.display = "none";
    }
}

function toggleActive(inputEl) {
    const extensionCard = inputEl.closest('.Extension');
    extensionCard.setAttribute('data-active', inputEl.checked ? 'true' : 'false');
}

function showAll() {
    const extensions = document.getElementsByClassName("Extension");
    document.getElementById("all").style.backgroundColor = "rgb(255, 78, 78)";
    document.getElementById("active").style.backgroundColor = "";
    document.getElementById("inactive").style.backgroundColor = "";
    for (let ext of extensions) {
        ext.style.display = ext.classList.contains("removed") ? "none" : "flex";
    }
}

function showActive() {
    const extensions = document.getElementsByClassName("Extension");
    document.getElementById("active").style.backgroundColor = "rgb(255, 78, 78)";
    document.getElementById("all").style.backgroundColor = "";
    document.getElementById("inactive").style.backgroundColor = "";
    for (let ext of extensions) {
        if (ext.classList.contains("removed") || ext.getAttribute('data-active') !== 'true') {
            ext.style.display = "none";
        } else {
            ext.style.display = "flex";
        }
    }
}

function showInactive() {
    const extensions = document.getElementsByClassName("Extension");
    document.getElementById("inactive").style.backgroundColor = "rgb(255, 78, 78)";
    document.getElementById("all").style.backgroundColor = "";
    document.getElementById("active").style.backgroundColor = "";
    for (let ext of extensions) {
        if (ext.classList.contains("removed") || ext.getAttribute('data-active') !== 'false') {
            ext.style.display = "none";
        } else {
            ext.style.display = "flex";
        }
    }
}




