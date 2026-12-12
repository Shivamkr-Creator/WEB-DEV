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

displaySongs();