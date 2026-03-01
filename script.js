//linin the parent div a
const parentDiv = document.querySelector(`div`);
//linking the btn
const btn = document.querySelector(`button`);
btn.textContent=`click me😉`;//adding the text content of the btn
//making the btn respond to the click event by cliking the btn
btn.addEventListener(`click`,()=>{
    //promptin the user to enter the number of squares 
   let userInput= prompt(`Enter the number of squares per side for the new grid!(<100) `)
   //changing the input to an intiger
    let size = parseInt(userInput);
    //checking if the inpu number is <100 && >1
    if (isNaN(size) || size <= 0||size>100) {alert(`Enter a Valid number between 1 and 100`);
    return;}
    //clearing the divs to restar drawing
    parentDiv.innerHTML=``;
    //calculating the size of each squares in the container
let squareSize = 960/size;
//making the container (parentDiv)  display flex and making the size of it constant=960
parentDiv.style.display=`flex`
parentDiv.style.flexWrap=`wrap`;
parentDiv.style.width=`960px`;
parentDiv.style.height=`960px`;
//creating the divs needed to fill the 960 height and width there number is the size variable and each square size is squareSize
for(let i=0;i<size * size;i++){
    //here we create the elements
    const newDiv=document.createElement(`div`);
    //here the style for each set of div
    newDiv.style=`background-color:white;flex:1 0 auto;`
    newDiv.style.backgroundColor = `white`;
        newDiv.style.width = `${squareSize}px`;
        newDiv.style.height = `${squareSize}px`;
        //the hoover feature is worked here by using event listner to listen to a maouse entering so that the background color changes to black
       newDiv.addEventListener(`mouseenter`,()=>{
           newDiv.style.backgroundColor=getRandomcolor();
        })
        parentDiv.appendChild(newDiv);
    }
})

function getRandomcolor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}