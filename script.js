const pages = document.querySelectorAll('.book-page');
let currentPageIndex = 0;

function nextPage() {
    if (currentPageIndex < pages.length) {
        // Ajoute la classe de rotation de la page
        pages[currentPageIndex].classList.add('is-flipped');
        // Ajuste les z-index pour le réalisme de la superposition
        pages[currentPageIndex].style.zIndex = currentPageIndex + 1;
        currentPageIndex++;
    }
}

function prevPage() {
    if (currentPageIndex > 0) {
        currentPageIndex--;
        pages[currentPageIndex].classList.remove('is-flipped');
        pages[currentPageIndex].style.zIndex = pages.length - currentPageIndex;
    }
}

function goToContact() {
    while(currentPageIndex < 5) {
        nextPage();
    }
}

function goToStart() {
    while(currentPageIndex > 0) {
        prevPage();
    }
}