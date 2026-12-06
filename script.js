/*
 * Home Assignment 3 - Sahar Amsalem Jungle
 *
 * ELEMENT NOT LEARNED IN CLASS: dataset (data-* attributes)
 * ----------------------------------------------------------
 * In index.html every animal has its own data-key, data-sound and data-name attributes, for example:
 *     <button class="animal lion" data-key="q" data-sound="sounds/lion.mp3" data-name="Lion">
 * In JavaScript, element.dataset gives access to all the data-* attributes of an element:
 *     animal.dataset.key   -> "q"
 *     animal.dataset.sound -> "sounds/lion.mp3"
 *     animal.dataset.name  -> "Lion"
 * Because every animal "knows" its own key, sound and name, one function can play all of them,
 * and there is no need for a long switch with a case for every animal.
 * To add a new animal, you only add one button in the HTML - no change in this file.
 */


// ===== Variables =====

const sounds = document.querySelectorAll("[data-key]");      // every element that plays a sound (animals + band)
const introScreen = document.getElementById("intro");       // the opening screen
const enterButton = document.getElementById("enter-btn");   // "Enter the Jungle" button
const nowPlaying = document.getElementById("now-playing");  // text under the title
const keysLegend = document.getElementById("keys-legend");  // list of keys at the bottom

const openingSong = new Audio("sounds/welcome.mp3");        // song for the opening
openingSong.volume = 0.5;

let currentAudio = null;    // the sound that is playing right now
let currentElement = null;  // the animal whose sound is playing right now


// ===== Opening screen =====

/* Browsers block sound before the user clicks on the page,
   so the opening song starts only after the click on "Enter the Jungle" */
enterButton.addEventListener("click", function () {
    openingSong.play().catch(function () {
        console.log("Could not play the opening song");
    });
    introScreen.classList.add("hidden");
});


// ===== Keys legend =====

// build the list of keys at the bottom of the page from the data-* attributes
for (let i = 0; i < sounds.length; i++) {
    const item = document.createElement("li");
    item.innerHTML = "<span>" + sounds[i].dataset.key.toUpperCase() + "</span> " + sounds[i].dataset.name;
    keysLegend.appendChild(item);
}


// ===== Mouse clicks =====

// add a click listener to every animal
for (let i = 0; i < sounds.length; i++) {
    sounds[i].addEventListener("click", function () {
        playSound(this);   // "this" is the animal that was clicked
    });
}


// ===== Keyboard =====

document.addEventListener("keydown", function (event) {
    // holding a key down fires many events - react only to the first one
    if (event.repeat) {
        return;
    }

    /* event.code is the physical key on the keyboard ("KeyQ", "KeyW"...), so it works
       in any language. event.key would give "/" instead of "q" when the keyboard is in Hebrew */
    const key = event.code.replace("Key", "").toLowerCase();   // "KeyQ" -> "q"
    const element = findByKey(key);

    // ignore keys that don't belong to any animal
    if (element !== null) {
        playSound(element);
    }
});


// ===== Functions =====

/* Returns the element whose data-key matches the pressed key, or null if there is none */
function findByKey(key) {
    for (let i = 0; i < sounds.length; i++) {
        if (sounds[i].dataset.key === key) {
            return sounds[i];
        }
    }
    return null;
}

/* Plays the sound of an element, shows its name and runs the animations */
function playSound(element) {
    stopCurrentSound();

    // the opening song stops when the user starts playing the animals
    openingSong.pause();

    currentAudio = new Audio(element.dataset.sound);
    currentElement = element;

    // play() fails if the sound file is missing - write a clear message in the console instead of an error
    currentAudio.play().catch(function () {
        console.log("Could not play " + element.dataset.sound);
    });

    // glow while the sound is playing, and remove the glow when it ends
    element.classList.add("playing");
    currentAudio.addEventListener("ended", function () {
        element.classList.remove("playing");
    });

    nowPlaying.innerHTML = "Now playing: " + element.dataset.name;

    pressAnimation(element);
}

/* Stops the sound that is playing now (if there is one) and removes its glow */
function stopCurrentSound() {
    if (currentAudio !== null) {
        currentAudio.pause();
        currentElement.classList.remove("playing");
    }
}

/* Short "pressed" effect: adds a class and removes it after 150ms */
function pressAnimation(element) {
    element.classList.add("pressed");
    setTimeout(function () {
        element.classList.remove("pressed");
    }, 150);
}
