const music = document.getElementById("bgMusic");

const openButton = document.querySelector(
    '#home a[href="#chapter1"]'
);

let musicStarted = false;

openButton.addEventListener("click", function () {
    if (musicStarted) return;

    music.volume = 0.4;

    music.play()
        .then(() => {
            musicStarted = true;
            console.log("Musik berhasil diputar!");
        })
        .catch((error) => {
            console.error("Musik gagal:", error);
        });
});
