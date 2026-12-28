let visible_views = (v) => {
    if (v>= 1000) {
        return `${Math.floor(v / 1000)}K`
    }
    else {
        return `${v}`
    }
}


function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    // Finish this function
    
    // creating a card div
    document.body.insertAdjacentHTML('afterbegin', '<div class="card"></div>')
    card = document.querySelector('.card')
    card.style.backgroundColor = 'rgb(25, 25, 25)'
    card.style.margin = '10px'
    card.style.padding = '10px'
    card.style.height = '150px'
    card.style.display = 'flex'
    card.style.borderRadius = '8px'
    
    // adding thumbnail and timestamp
    card.insertAdjacentHTML('afterbegin', '<div class="tbn"></div>')
    document.querySelector('.tbn').insertAdjacentHTML('beforeend', '<img class="tbnimg" height=100%>')
    document.querySelector('.tbn').insertAdjacentHTML('beforeend', '<div class="tstamp"></div>')
    tbnl = document.querySelector('.tbn')
    tbnimg = document.querySelector('.tbnimg')
    timeStamp = document.querySelector('.tstamp')
    
    tbnimg.setAttribute('src', thumbnail)
    tbnimg.style.borderRadius = '8px'
    
    tbnl.style.display = 'flex'
    tbnl.style.position = 'relative'
    
    timeStamp.append(duration) // passing timestamp duration
    timeStamp.style.position = 'absolute'
    timeStamp.style.bottom = '5px'
    timeStamp.style.right = '5px'
    timeStamp.style.color = 'white'
    timeStamp.style.backgroundColor = 'rgba(0, 0, 0, 0.8)'
    timeStamp.style.fontSize = '12px'
    timeStamp.style.fontWeight = 'bold'
    timeStamp.style.padding = '5px'
    timeStamp.style.borderRadius = '3px'

    // adding details section
    card.insertAdjacentHTML('beforeend', '<div class="details"></div>')
    details = document.querySelector('.details')

    details.style.color = 'white'
    details.style.margin = '0 10px'
    details.insertAdjacentHTML('beforeend', '<h3 class="title"></h3>')
    details.insertAdjacentHTML('beforeend', '<p class="info"></p>')
    ttl = document.querySelector('.title')
    info = document.querySelector('.info')

    // passing details
    ttl.append(title)
    ttl.style.marginTop = '5px'
    info.append(`${cName} • `) // `\u2022` is unicode for • ie. bullet point
    info.append(`${visible_views(views)} views \u2022 `)
    info.append(`${monthsOld} months ago`)
    info.style.color = 'rgb(187, 187, 187)'

}

document.querySelector('.create').addEventListener('click', () => {

    createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")
})