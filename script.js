const images = document.querySelectorAll(".gallery img");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const caption = document.getElementById("imageCaption");
const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let startX = 0;

function openModal(index) {
    currentIndex = index;
    modal.classList.add("active");
    updateModal();
}

function updateModal() {
    modalImg.src = images[currentIndex].src;
    caption.textContent = images[currentIndex].alt;
}

function closeModal() {
    modal.classList.remove("active");
}

function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    updateModal();
}

function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateModal();
}

images.forEach((img, index) => {
    img.addEventListener("click", () => openModal(index));
});

closeBtn.addEventListener("click", closeModal);
nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);

modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
    if (!modal.classList.contains("active")) return;

    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
});

/* Swipe support */
modal.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

modal.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50) showNext();
    if (diff < -50) showPrev();
});
const specCards = document.querySelectorAll(".spec-card");
const specModal = document.getElementById("specModal");
const specTitle = document.getElementById("specTitle");
const specDescription = document.getElementById("specDescription");
const specClose = document.querySelector(".spec-close");

specCards.forEach(card => {
    card.addEventListener("click", () => {
        specTitle.textContent = card.dataset.title;
        specDescription.textContent = card.dataset.description;
        specModal.classList.add("active");
    });
});

specClose.addEventListener("click", () => {
    specModal.classList.remove("active");
});

specModal.addEventListener("click", e => {
    if (e.target === specModal) {
        specModal.classList.remove("active");
    }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        specModal.classList.remove("active");
    }
});
