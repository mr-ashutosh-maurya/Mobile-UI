
function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    // Update the time display
    const timeDisplay1 = document.getElementById("current-time1");
    const timeDisplay2 = document.getElementById("current-time2");
    const timeDisplay3 = document.getElementById("current-time3");
    const timeDisplay4 = document.getElementById("current-time4");
    
    timeDisplay1.textContent = `${formattedHours}:${formattedMinutes} `;
    timeDisplay2.textContent = `${formattedHours}:${formattedMinutes} `;
    timeDisplay3.textContent = `${formattedHours}:${formattedMinutes} `;
    timeDisplay4.textContent = `${formattedHours}:${formattedMinutes} `;
}

// Update date function
function updateDate() {
    const now = new Date();
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    const formattedDate = now.toLocaleDateString('en-US', options);
    document.getElementById("current-date").textContent = formattedDate;
}

// Update the time every second
setInterval(updateTime, 1000);

// Initial call to display the time immediately
updateTime();
updateDate();

let folder = document.querySelector(".folder");

document.addEventListener("click", (e) => {
    if (e.target === folder || folder.contains(e.target)) {
        if (folder.classList.contains("close")) {
            folder.classList.remove("close");
            folder.classList.add("open");
        }
    } else {
        if (folder.classList.contains("open")) {
            folder.classList.remove("open");
            folder.classList.add("close");
        }
    }
});

// Page navigation functionality
const body = document.querySelector('.body');
const dots = document.querySelectorAll('.nav-dots .dot');

// Initialize to show middle page (index 1)
body.scrollLeft = body.offsetWidth;

// Update active dot based on scroll position
body.addEventListener('scroll', () => {
    const scrollPos = body.scrollLeft;
    const pageWidth = body.offsetWidth;
    const currentPage = Math.round(scrollPos / pageWidth);
    
    dots.forEach((dot, index) => {
        if (index === currentPage) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
});

// Dot click navigation
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const pageIndex = parseInt(dot.getAttribute('data-page'));
        body.scrollLeft = pageIndex * body.offsetWidth;
    });
});

// Swipe navigation for touch devices
let startX = 0;
let endX = 0;

body.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});

body.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    
    if (startX - endX > swipeThreshold) {
        // Swipe left - go to next page
        const currentScroll = body.scrollLeft;
        const pageWidth = body.offsetWidth;
        const currentPage = Math.round(currentScroll / pageWidth);
        const nextPage = Math.min(currentPage + 1, 2);
        body.scrollLeft = nextPage * pageWidth;
    } else if (endX - startX > swipeThreshold) {
        // Swipe right - go to previous page
        const currentScroll = body.scrollLeft;
        const pageWidth = body.offsetWidth;
        const currentPage = Math.round(currentScroll / pageWidth);
        const prevPage = Math.max(currentPage - 1, 0);
        body.scrollLeft = prevPage * pageWidth;
    }
}