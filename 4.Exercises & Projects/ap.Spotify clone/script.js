// ===== YOU ONLY EDIT THIS LIST =====
let songs = [
    {
        title: "Tum Se Hi",
        artist: "Shivam",
        src: "songs/tum-se-hi.mp3",
        cover: "songs/Angry_(mood)/cover.jpg"
    },
    {
        title: "Raabta",
        artist: "Arijit Singh",
        src: "songs/raabta.mp3",
        cover: "songs/Bright_(mood)/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/Chill_(mood)/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/cs/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/Dark_(mood)/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/Diljit/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/karan aujla/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/Love_(mood)/cover.jpg"
    },
    {
        title: "Kesariya",
        artist: "Arijit Singh",
        src: "https://example.com/kesariya.mp3", // you can even put online link
        cover: "songs/ncs/cover.jpg"
    }
];
// ===================================

let currentSong = new Audio();

function displaySongs() {
    let songsUl = document.querySelector(".songslist ul");
    songsUl.innerHTML = ""; // clear old list

    for (let index = 0; index < songs.length; index++) {
        const song = songs[index];
        songsUl.innerHTML += `<li data-index="${index}">
            <img src="${song.cover}" alt="music">
            <div class="songinfo">
                <div>${song.title}</div>
                <div>${song.artist}</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img src="assets/play.svg" alt="playicon">
            </div>
        </li>`;
    }

    // Click to play
    document.querySelectorAll(".songslist li").forEach(li => {
        li.addEventListener("click", () => {
            let index = li.getAttribute("data-index");
            playSong(index);
        });
    });
}

function playSong(index) {
    currentSong.src = songs[index].src;
    currentSong.play();
    console.log("Now playing:", songs[index].title);
}

function displayPlaylists() {
    let cardContainer = document.querySelector(".cardContainer");
    cardContainer.innerHTML = "";

    songs.forEach((song, index) => {
        cardContainer.innerHTML += `
        <div class="card" data-index="${index}">
            <div class="play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 20V4L19 12L5 20Z" fill="#000"/>
                </svg>
            </div>
            <img src="${song.cover}" alt="${song.title}">
            <h2>${song.title}</h2>
            <p>${song.artist}</p>
        </div>`;
    });

    // Card pe click karne se wahi gaana bajega
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            playSong(Number(card.getAttribute("data-index")));
        });
    });
}

let playBtn = document.getElementById("play");

function playSong(index) {
    currentIndex = index;
    currentSong.src = songs[index].src;
    currentSong.play();
    playBtn.src = "assets/pause.svg";

    document.querySelector(".songinfo").innerHTML = 
        `${songs[index].title} - ${songs[index].artist}`;
}

// Play / Pause button
playBtn.addEventListener("click", () => {
    if (currentIndex === -1) {
        playSong(0); // koi gaana select nahi hai to pehla bajao
        return;
    }
    if (currentSong.paused) {
        currentSong.play();
        playBtn.src = "assets/pause.svg";
    } else {
        currentSong.pause();
        playBtn.src = "assets/play.svg";
    }
});

// Next button
document.getElementById("next").addEventListener("click", () => {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= songs.length) nextIndex = 0;
    playSong(nextIndex);
});

// Previous button
document.getElementById("previous").addEventListener("click", () => {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = songs.length - 1;
    playSong(prevIndex);
});

// Time update + seekbar circle move
currentSong.addEventListener("timeupdate", () => {
    let current = formatTime(currentSong.currentTime);
    let duration = formatTime(currentSong.duration);
    document.querySelector(".songtime").innerHTML = `${current} / ${duration}`;

    if (currentSong.duration) {
        let percent = (currentSong.currentTime / currentSong.duration) * 100;
        document.querySelector(".circle").style.left = percent + "%";
    }
});

function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

// Seekbar pe click karke gaana aage karo
document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = (currentSong.duration * percent) / 100;
});

// Gaana khatam ho to agla apne aap baje
currentSong.addEventListener("ended", () => {
    document.getElementById("next").click();
});

displaySongs();
displayPlaylists();
