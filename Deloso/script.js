let timerInterval;
let seconds = 60;
let isRunning = false;
const timeElement = document.getElementById('time');
const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const stopButton = document.getElementById('stop');
startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
stopButton.addEventListener('click', stopTimer);
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      seconds--;
      timeElement.textContent = seconds;
        if (seconds <= 0) {
          clearInterval(timerInterval);
          timeElement.textContent = "Time's up!";
        }
    }, 1000);
  }
}
function pauseTimer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timerInterval);
  }
}
function stopTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  seconds = 60;
  timeElement.textContent = seconds;
}