function updateCountdown() {
  const targetDate = new Date('2026-01-08T00:00:00');
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerText = "🚀 Now Live!";
    return;
  }

  const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
  const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 30);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

  const countdownText = `${months} mo ${days} d ${hours} h`;
  document.getElementById("countdown").innerText = countdownText;
}

updateCountdown();
setInterval(updateCountdown, 3600000);
