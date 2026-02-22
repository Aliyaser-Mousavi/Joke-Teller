const button = document.getElementById("button");
const jokeText = document.getElementById("joke-text");
const card = document.getElementById("card");
document.addEventListener("mousemove", (e) => {
  let xAxis = (window.innerWidth / 2 - e.pageX) / 30;
  let yAxis = (window.innerHeight / 2 - e.pageY) / 30;
  card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

const synth = window.speechSynthesis;
let voice = null;

function setVoice() {
  const voices = synth.getVoices();
  voice =
    voices.find((v) => v.name.includes("Google US English")) ||
    voices.find((v) => v.lang === "en-US") ||
    voices[0];
}

if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = setVoice;

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.rate = 1;
  utterance.onstart = () => {
    button.disabled = true;
  };
  utterance.onend = () => {
    button.disabled = false;
  };
  synth.speak(utterance);
}

async function getJoke() {
  const apiURL =
    "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,political,racist";
  try {
    jokeText.innerText = "SYNCHRONIZING...";
    const response = await fetch(apiURL);
    const data = await response.json();
    const joke = data.setup ? `${data.setup} ... ${data.delivery}` : data.joke;
    jokeText.innerText = joke;
    speak(joke);
  } catch (e) {
    jokeText.innerText = "CONNECTION ERROR.";
    button.disabled = false;
  }
}

button.addEventListener("click", getJoke);
setVoice();
