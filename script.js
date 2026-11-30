function openModal() {
    document.getElementById("modalOverlay").style.display = "flex";
}

function closeModal() {
    document.getElementById("modalOverlay").style.display = "none";
}

// Close modal when user clicks outside the box
window.onclick = function(event) {
    let overlay = document.getElementById("modalOverlay");

    if (event.target === overlay) {
        closeModal();
    }
};




