const form = document.getElementById("container");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const boy = document.getElementById("boy");
    const girl = document.getElementById("girl");
    
    const l1 = boy.value.length;
    const l2 = girl.value.length;
    const result = (l1+l2)%100;
    document.getElementById("h2").textContent = ` Result: Your love percentage is ${result}%`;
    form.reset();

});