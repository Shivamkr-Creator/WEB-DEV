async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    // console.log(as);
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href)
        }
    }
    return songs
    // console.log(songs);
}

async function main() {
    //getting songs from the server
    let songs = await getSongs();
    console.log(songs);

    let songsUl = document.querySelector(".songslist").getElementsByTagName("ul")[0];
    for (const song of songs) {
        songsUl.innerHTML = songsUl.innerHtml + `<li>${song}</li>`;
    }

    //playing the songs
    var audio = new Audio(songs[0]);
    audio.play();

    audio.addEventListener("ontimeupdate", () => {
        let duration = audio.duration;
        // audio.play();
    });
}
main();