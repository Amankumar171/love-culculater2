setInterval(() => {
    const countdown = document.getElementById('countdown');
    const currentTime = Date.now();
    const olympicDate = new Date('2028, 7, 26').getTime();
    const timeDifference = olympicDate - currentTime;
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
    countdown.textContent = `Time until 2028 Olympics: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}, 1000); 