var currentSong = new Audio;
let volumeControl = document.getElementById("volume")
let songs;
let song_t1;
let subdir;

//
volumeControl.value = localStorage.getItem('volume')
currentSong.volume = volumeControl.value / 100

// converts time in sec to formatted
let secToTime = (sec) => {
    // returns in format 00:00
    let secval = '00', minval = '00'
    if (sec < 60) {
        secval = (sec < 10) ? ('0' + Math.floor(sec)) : Math.floor(sec)
    } else {
        secval = Math.floor(sec) % 60 < 10 ? '0' + Math.floor(sec) % 60 : Math.floor(sec) % 60
        minval = (sec / 60 < 10) ? ('0' + Math.floor(sec / 60)) : Math.floor(sec / 60)
    }
    return `${minval}:${secval}`;
}


var playOne = document.querySelector(".playOne")
var playTwo = document.querySelector(".playTwo")


// function to get songs from the songs directory
// returns an array of song names
async function getSongs(subfolder = "") {
    // fetching from local server
    let s = await fetch(`http://127.0.0.1:5500/songs/${subfolder}`)
    // console.log('done');

    let response = await s.text()
    let div = document.createElement("div")
    div.innerHTML = response
    let as = div.getElementsByTagName("a")

    // getting songs in an array
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href)
        }
    }

    return songs
}


let playpause = document.getElementById("playpause")
let nextSong = document.getElementById("next")
let previousSong = document.getElementById("previous")

const playSong = (track, paused = false) => {
    currentSong.src = "/songs/" + track ///////// need to add subfolder
    if (!paused) {
        currentSong.play()
        playpause.src = "pause.svg"
    }

    // update the info in progress bar
    playOne.innerHTML =
        `
    <div><img src="http://127.0.0.1:5500/songs/${track.split("/")[0]}/cover.jpg" alt="" width="50px"></div>
    <div class="songInfo flex column">
        <span id="songName">${track.split("/")[1].split(".")[0]}</span>
        <span id="songArtist">vedansh</span>
    </div>`

    document.querySelector("#curTime").innerHTML = secToTime(currentSong.currentTime)
    document.querySelector("#duration").innerHTML = localStorage.getItem(track)
    volumeControl.value = 100
    volumeControl.value = localStorage.getItem('volume')

    currentSong.volume = volumeControl.value / 100

    // set track duration
    setTimeout(() => {
        localStorage.setItem(track, secToTime(currentSong.duration))
    }, 50);

    // set volume
    setTimeout(() => {
        localStorage.setItem('volume', volumeControl.value)
    }, 50);
}


// populate the library
let librarySongsList = document.querySelector(".librarySongsList")

let songLibraryPopulating = (songArr, songDir) => {

    librarySongsList.innerHTML = ""
    for (let song of songArr) {
        librarySongsList.innerHTML += `
        <li class="flex">
        <img src="music.svg" width="40px" class="invert" alt="">
        
        <div class="songInfo">
            <div>${song.split('/songs/')[1].split("/").at(-1).replaceAll('%20', ' ')}</div>
            <div>Vedansh</div>
        </div>
        </li>`
    }

    // playing songs via library
    Array.from(librarySongsList.querySelectorAll(".songInfo")).forEach(e => {
        e.addEventListener("click", () => {
            console.log(e.firstElementChild.innerHTML);
            playSong(songDir + "/" + e.firstElementChild.innerHTML)
        })
        // console.log(e);
    })

    // playSong(songs[0] by default
    playSong(
        track = songDir + "/" + librarySongsList.querySelectorAll(".songInfo")[0].firstElementChild.textContent,
        paused = false
    );
}

let cardsContainer = document.querySelector(".cardsContainer")
// dynamically adding libraries from directory
async function dynamicFolders() {
    let a = await fetch("http://127.0.0.1:5500/songs/")
    let response = await a.text()

    let div = document.createElement('div')
    div.innerHTML = response
    let anchors = div.getElementsByTagName('a')
    let folders = Array.from(anchors).filter(e => e.href.includes("songs/"))
    for (let i = 0; i < folders.length; i++) {
        folders[i] = folders[i].href.split("/").at(-1)
    }
    // console.log(folders);

    for (let i = 0; i < folders.length; i++) {
        let b = await fetch(`http://127.0.0.1:5500/songs/${folders[i]}/info.json`)
        let json = await b.json();
        // console.log(json);

        cardsContainer.innerHTML += `<div class="card" data-dir="${folders[i]}">
            <svg class="play" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48">
                <circle cx="12" cy="12" r="12" fill="#1ED760" />
                <path d="M9 6.5v11l9-5.5z" fill="black" />
            </svg>

            <img src="http://127.0.0.1:5500/songs/${folders[i]}/cover.jpg" alt="">
            <h3>${json.title}</h3>
            <p>${json.description}</p>
        </div>`
    }
}


// main function
(async function () {

    await dynamicFolders()

    // getting songs from main dir by default
    // songs = await getSongs()
    // songLibraryPopulating(songs)

    // playpause button funcion
    playpause.addEventListener('click', () => {
        if (currentSong.paused) {
            currentSong.play()
            // playSong(currentSong)
            playpause.src = "pause.svg"
        } else {
            currentSong.pause()
            playpause.src = "play.svg"
        }
    })

    // previous next button function
    nextSong.addEventListener("click", () => {
        let current = currentSong.src
        let index = song_t1.indexOf(current)
        try {
            let next = song_t1[index + 1].split("/").at(-1).replaceAll("%20", " ")
            playSong(subdir + "/" + next)
        } catch (error) {
            console.log('no next song');

        }

    })
    previousSong.addEventListener("click", () => {
        let current = currentSong.src
        let index = song_t1.indexOf(current)
        try {
            let previous = song_t1[index - 1].split("/").at(-1).replaceAll("%20", " ")
            playSong(subdir + "/" + previous)
        } catch (error) {
            console.log("no previous song")
        }

    })


    // time update and seekbar function
    currentSong.addEventListener("timeupdate", () => {
        // console.log(currentSong.currentTime); // in seconds
        // console.log(currentSong.duration); // in seconds

        document.querySelector("#curTime").innerHTML = secToTime(currentSong.currentTime)
        document.querySelector("#duration").innerHTML = secToTime(currentSong.duration)

        document.querySelector(".progress").style.width = (currentSong.currentTime / currentSong.duration) * 100 + "%"
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 - 1 + "%"


    })

    // volume control
    volumeControl.addEventListener("click", () => {
        console.log(volumeControl.value)
        currentSong.volume = volumeControl.value / 100
        localStorage.setItem('volume', volumeControl.value)
    })

    // adding seekbar functionality
    document.querySelector(".seekbar").addEventListener("click", e => {
        const seekbar = e.currentTarget
        const rect = seekbar.getBoundingClientRect()
        const percent = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
        currentSong.currentTime = currentSong.duration * percent
    })

    // adding songs based on the library
    let cards = document.querySelectorAll(".card")
    cards.forEach(cell => {
        cell.addEventListener('click', async e => {
            subdir = e.currentTarget.getAttribute("data-dir");
            // playSong(e.currentTarget.getAttribute("data-dir") + "/" + "sensacya - got my heart on sale.mp3")
            song_t1 = await getSongs(subdir)
            // console.log(song_t1)
            songLibraryPopulating(songArr = song_t1, songDir = subdir)
        })
    })





})()