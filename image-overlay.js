export default function showImageOverlay() {
    // create the div wrapper
    const overlayImage = document.createElement("div");
    overlayImage.classList.add("image-overlay");

    // create the image child
    const img = document.createElement("img");
    img.src = "./images/darth-vader.jpg";

    // append the image as a child to the overlayImage div
    overlayImage.appendChild(img);

    // attach the overlayImage to the DOM
    document.body.appendChild(overlayImage);

    // transition opacity to 1 and height to 100%
    requestAnimationFrame(() => {
        overlayImage.style.opacity = 1;
        overlayImage.style.height = `${100}%`;
    });
};