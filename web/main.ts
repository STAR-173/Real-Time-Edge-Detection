const frame = document.getElementById("frame") as HTMLImageElement;
const stats = document.getElementById("stats") as HTMLDivElement;

let fps = 15;
let resolution = "1280x720";

setInterval(() => {
    stats.textContent = `Resolution: ${resolution} | FPS: ${fps}`;
}, 1000 / fps);

function updateFrame(newSrc: string) {
    frame.src = newSrc;
}
