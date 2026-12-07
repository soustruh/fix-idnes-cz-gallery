const fillClass = "fix-idnes-fill";
const fullSizeClass = "fix-idnes-full-size";

// A click on a small photo stretches it to the window. A click on a large photo shows it
// at full size and keeps the clicked point of the photo under the mouse pointer.
document.addEventListener("click", (event) => {
    const image = event.target.closest("#gallery .item.show .image");
    if (!image) return;

    const frame = image.parentElement;
    const box = image.getBoundingClientRect();
    const ratioX = (event.clientX - box.left) / box.width;
    const ratioY = (event.clientY - box.top) / box.height;

    const isSmall =
        image.naturalWidth <= frame.clientWidth && image.naturalHeight <= frame.clientHeight;
    image.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight);
    document.documentElement.classList.toggle(isSmall ? fillClass : fullSizeClass);
    frame.scrollLeft = image.offsetLeft + ratioX * image.offsetWidth - event.clientX;
    frame.scrollTop = image.offsetTop + ratioY * image.offsetHeight - event.clientY;
});

// Every photo starts at its default size.
window.navigation.addEventListener("currententrychange", () => {
    document.documentElement.classList.remove(fillClass, fullSizeClass);
});

// The gallery moves on mousedown and keeps moving until mouseup, so a click sends both.
function press(link) {
    for (const type of ["mousedown", "mouseup"]) {
        link.dispatchEvent(new MouseEvent(type, { bubbles: true }));
    }
}

// Own controls replace the original gallery header, which stays hidden and does the work.
function showPanel(siteNavigation) {
    const panel = document.createElement("div");
    panel.id = "fix-idnes-panel";
    panel.innerHTML = `
        <button><svg viewBox="0 0 20 20"><path d="M12 4 6 10l6 6" /></svg></button>
        <span></span>
        <button><svg viewBox="0 0 20 20"><path d="m8 4 6 6-6 6" /></svg></button>
        <a><svg viewBox="0 0 20 20"><path d="M3 3h5v5H3zm9 0h5v5h-5zM3 12h5v5H3zm9 0h5v5h-5z" /></svg></a>
        <a><svg viewBox="0 0 20 20"><path d="m5 5 10 10m0-10L5 15" /></svg></a>`;

    const counter = panel.querySelector("span");
    const showCounter = () => {
        counter.textContent = siteNavigation.textContent.trim();
    };
    showCounter();
    new MutationObserver(showCounter).observe(siteNavigation, {
        childList: true,
        characterData: true,
        subtree: true,
    });

    const [previous, next] = panel.querySelectorAll("button");
    const [thumbnails, close] = panel.querySelectorAll("a");
    previous.addEventListener("click", () => press(siteNavigation.querySelector(".img-prev")));
    next.addEventListener("click", () => press(siteNavigation.querySelector(".img-next")));
    thumbnails.href = document.getElementById("nahledy").href;
    close.href = document.getElementById("zavrit").href;
    document.body.appendChild(panel);
}

const siteNavigation = document.getElementById("navigation");
if (siteNavigation) showPanel(siteNavigation);
