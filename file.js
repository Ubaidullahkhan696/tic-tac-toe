const boxes = document.querySelectorAll(".box");
const span = document.querySelector('#winnrSpan')
console.log(boxes)



let turn = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]




const showWinner = (pos) =>{
    span.innerHTML = "The winner is " + pos;
    
    (function() {
        for(box of boxes){
            box.disabled = true;
        }
    })();
}


const winner = () =>{
    for(pattern of winPattern){
        const pos1 =boxes[pattern[0]].innerHTML
        const pos2 =boxes[pattern[1]].innerHTML
        const pos3 =boxes[pattern[2]].innerHTML

        if(pos1!=""    &&     pos2!=""    &&    pos3 != ""){
            if(pos1 === pos2 && pos2===pos3){
                console.log(pos1)
                showWinner(pos1)
            }
        }
    }
    console.log("-----over-----")
}


boxes.forEach((element)=>{
    element.addEventListener("click",
        ()=>{
            if(turn && element.innerHTML===""){
                element.innerHTML = "O";
                turn = false;
            }
            else if(!turn && element.innerHTML===""){
                element.innerHTML = "X"
                turn = true;
            }
            // const postions = element.innerHTML;
            winner();
        }
    )
})


