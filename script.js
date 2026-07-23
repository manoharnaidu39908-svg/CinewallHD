// ===============================
// CineWall HD - script.js
// ===============================

// Search Wallpapers
function searchWallpaper() {
    const input = document.getElementById("search").value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

// Category Filter
function filterCat(category) {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (category === "All" || card.dataset.cat === category) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });

    // Search text clear
    document.getElementById("search").value = "";
}

// Full Screen Viewer
function openImage(src) {
    const viewer = document.getElementById("viewer");
    const viewerImg = document.getElementById("viewerImg");

    viewerImg.src = src;
    viewer.style.display = "flex";
}

// Close Viewer
function closeImage() {
    document.getElementById("viewer").style.display = "none";
}

// Close when clicking background
document.addEventListener("DOMContentLoaded", () => {
    const viewer = document.getElementById("viewer");

    viewer.addEventListener("click", function (e) {
        if (e.target === viewer) {
            closeImage();
        }
    });
});

// ESC key close
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeImage();
    }
});

// WhatsApp Share
function shareWhatsApp(title) {

    const message =
        "🌟 " + title +
        "\n\nDownload more wallpapers from CineWall HD.";

    const url =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// Copy Website Link
function copyLink() {

    navigator.clipboard.writeText(window.location.href)
        .then(() => {
            alert("Website link copied.");
        })
        .catch(() => {
            alert("Unable to copy link.");
        });

}

// Console Message
console.log("✅ CineWall HD Loaded Successfully");