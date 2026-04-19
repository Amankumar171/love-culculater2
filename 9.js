const body= document.querySelector("body");

body.addEventListener("click",(e)=>{
    console.log(e.clientX,e.clientY)
    const circleEment=document.createElement("div")
    circleEment.classList.add("circle")

    const color=["red","blue","green","orange", "purple","pink"]
    circleEment.style.background=color[Math.floor(Math.random)*6]


    circleEment.style.top=`${e.clientX}px`;
    circleEment.style.left=`${e.clientY}px`;
    body.append(circleEment);


});