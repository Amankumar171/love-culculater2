const form= document.querySelector("form")
const alltask=document.querySelector("alltask")
const input= document.querySelector("input")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    
    const text= input.value.trim()
    if(text=="")
        return;
    const prent= document.createElement("div")
    const task= document.createElement("span")
    task.textContent= text
    const deletebutton= document.createElement("deletebutton")
    deletebutton.textContent="delete"
    deletebutton.style.width="30px"
    const donebutton= document.createElement("donebutton")
    donebutton.textContent="done"
    donebutton.style.width= "40px"
    donebutton.style.marginRight="10px"

    parent.append(task,deletebutton,donebutton);

    alltask.append(prent);




});
