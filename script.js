const music = document.getElementById("bgMusic");
const openButton = document.querySelector('#home a[href="#chapter1"]');

openButton.addEventListener("click", function () {
    music.volume = 0.4;

    music.play()
        .then(() => {
            console.log("MUSIK BERHASIL DIPUTAR!");
        })
        .catch((error) => {
            console.error("GAGAL MEMUTAR MUSIK:", error);
        });
});
