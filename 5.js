setInterval(() => {
    const div = document.getElementById('time');
    const date = new Date();
    div.textContent = date.toLocaleTimeString();
}, 1000);

