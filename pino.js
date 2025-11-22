var pinoData = [
  { key: "a", sound_url: "a" },

  {
    key: "b",
    sound_url: "b",
    subkey: { key: "1", sound_url: "1" }
  },

  { key: "c", sound_url: "c" },
  { key: "d", sound_url: "d" },

  {
    key: "e",
    sound_url: "e",
    subkey: { key: "2", sound_url: "2" }
  },

  { key: "f", sound_url: "f" },

  {
    key: "g",
    sound_url: "g",
    subkey: { key: "3", sound_url: "3" }
  },

  { key: "h", sound_url: "h" },
  { key: "i", sound_url: "i" },

  {
    key: "j",
    sound_url: "j",
    subkey: { key: "4", sound_url: "4" }
  },

  { key: "k", sound_url: "k" },

  {
    key: "l",
    sound_url: "l",
    subkey: { key: "5", sound_url: "5" }
  },

  { key: "m", sound_url: "m" },

  {
    key: "n",
    sound_url: "n",
    subkey: { key: "6", sound_url: "6" }
  },

  { key: "o", sound_url: "o" },
  { key: "p", sound_url: "p" },

  {
    key: "q",
    sound_url: "q",
    subkey: { key: "7", sound_url: "7" }
  },

  { key: "r", sound_url: "r" },

  {
    key: "s",
    sound_url: "s",
    subkey: { key: "8", sound_url: "8" }
  },

  { key: "t", sound_url: "t" }
];




var main = document.querySelector(`.main`)
var sum = " "

pinoData.forEach(function(elem){
    sum = sum + ` <div class="keys">  <div class="whiteKey" id="${elem.key}"> ${elem.key}  </div> 
                 ${(elem.subkey !== undefined)? `<div class="subKey" id="${elem.subkey.key}">${elem.subkey.key}</div>`   : " "}
                 </div>`
    main.innerHTML = sum;
    
    
})


document.addEventListener(`keydown`, function(event) {
   
    var playWhite = document.getElementById(`${event.key}`)
    if (playWhite !== null){
    var audio = new Audio(`./assists/${event.key}.mp3`)
 playWhite.style.backgroundColor = `wheat`
 playWhite.style.backgroundColor = `wheat`
    setTimeout(function() {
      if(isNaN(+playWhite.id)){
        playWhite.style.backgroundColor = `white`
      } else {playWhite.style.backgroundColor = `black`}
    }, 350);
   
     audio.play()}
     else{ console.log(`no sound for ${event.key}`)
     }
 
    
}
)



