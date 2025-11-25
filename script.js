// create a 16x16 grid how?
// for loop to create a row
// for loop to create coloumn
// put each row in a div and set display to flex
// make all the grids the same class
// make all the div rows the same class

// grid Done!
// make it a function its parameter the dimenstions

// function PlayGridGame(dimenstions) {}

const container = document.querySelector(".container")


function makeGrid(dimenstions)
{
    for(let i = 0; i < dimenstions; i++)
    {
    //create row div
    let row_div = document.createElement("div")
    row_div.classList.add("row")
    row_div.style["display"] = "flex"

    //create 16 square row..
    for(let j = 0; j < dimenstions; j++)
    {
        let grid_square = document.createElement("div")
        grid_square.classList.add("square")
        row_div.appendChild(grid_square)
    }
    container.appendChild(row_div)

    }
    let grid_squares = document.querySelectorAll(".square")

    console.log(grid_squares)

    grid_squares.forEach(function(square) {

    square.addEventListener('mouseover', function(event)
    {
        let red = Math.floor(Math.random() * 256);
        let green = Math.floor(Math.random() * 256);
        let blue = Math.floor(Math.random() * 256);
        let randomColor = `rgb(${red}, ${green}, ${blue})`;
        event.target.style.backgroundColor = randomColor
        event.target.style["transform"] = "scale(1.1)"
    })

})
}


makeGrid(16)

const btn = document.querySelector("button")

    btn.addEventListener("click", function() { 
    let dimenstions = +prompt("What is the dimenstions of your grid? ")
    container.innerHTML = ''
    makeGrid(dimenstions)
    }
)
