const myPlaylist = ["We will rock you", "Old town road", "All I want for Christmas is you", "Jingle bell rock"]

for (let i = 0; i < myPlaylist.length; i++) {
    const song = myPlaylist[i]
    console.log(`Song = ${song}\n`)
}
console.log(`\nnumber of songs = ${myPlaylist.length}`)

const logSong = (playlist, index) => {
    console.log(`index ${index} = ${playlist[index]}`)
}

logSong(myPlaylist, 0)
logSong(myPlaylist, 2)
logSong(myPlaylist, myPlaylist.length - 1)

myPlaylist.push('Seven nation army')
myPlaylist.unshift('Sicko Mode')
console.log(`songs = ${myPlaylist}\n\nlength = ${myPlaylist.length}`)

const removedSong = myPlaylist.pop()  
console.log(`removed: ${removedSong}`)

myPlaylist[1] = 'Friday'             
console.log(myPlaylist)