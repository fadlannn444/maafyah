
const music = document.getElementById("bgMusic");

const openButton = document.querySelector(
    '#home a[href="#chapter1"]'
);

let musicStarted = false;

openButton.addEventListener("click", async () => {

    if (musicStarted) return;

    music.volume = 0.4;

    try {
        await music.play();
        musicStarted = true;
    } catch (error) {
        console.log("Musik gagal diputar:", error);
    }

});
