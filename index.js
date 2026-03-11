document.getElementById("formulari").addEventListener("submit", function (e) {
    e.preventDefault(); 

    Swal.fire({
        title: "Missatge enviat!",
        text: "Gràcies per contactar amb mi. Et respondrem aviat!",
        icon: "success",
        showConfirmButton: true,
        confirmButtonText: "Gracies!",
        background: "#fff3e0",          
        color: "#d84315",              
        iconColor: "#ff6f00",           
        showClass: {
            popup: 'animate__animated animate__bounceIn' 
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOut' 
        }
    });

    this.reset();
});

function playAudio(id) {
    const audio = document.getElementById(id);
    audio.play();
}

function pauseAudio(id) {
    const audio = document.getElementById(id);
    audio.pause();
}

function stopAudio(id) {
    const audio = document.getElementById(id);
    audio.pause();
    audio.currentTime = 0;
}

function volumeUp(id) {
    const audio = document.getElementById(id);
    if (audio.volume < 1) {
        audio.volume += 0.1;
    }
}

function volumeDown(id) {
    const audio = document.getElementById(id);
    if (audio.volume > 0) {
        audio.volume -= 0.1;
    }
}

function rewindAudio(id) {
    const audio = document.getElementById(id);
    audio.currentTime = Math.max(0, audio.currentTime - 5);
}

function forwardAudio(id) {
    const audio = document.getElementById(id);
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
}

function muteAudio(id) {
    const audio = document.getElementById(id);
    audio.muted = !audio.muted;
}