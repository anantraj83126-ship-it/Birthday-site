const target = new Date('December 17, 2025').getTime();
setInterval(() => {
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('countdown').innerText = 'Happy Birthday!';
    return;
  }
  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff/ (1000*60*60)) % 24);
  const m = Math.floor((diff/ (1000*60)) % 60);
  const s = Math.floor((diff/ 1000) % 60);
  document.getElementById('countdown').innerText = `${d}d ${h}h ${m}m ${s}s`;
}, 1000);
