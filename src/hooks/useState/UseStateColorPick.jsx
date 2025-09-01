// import React,{ useState } from "react";

// export default function UseStateColorPick() {
//     const [color, setColor] = useState("#ff0000"); // innitial value using useState---->red [color is  (state) retrun a variable , setColor is (setState) function name, setColor is used to update the value of color ]
    

//     const colors = [
//         { name: "Red", value: "#ff0000" },
//         { name: "Green", value: "#00ff00" },
//         { name: "Blue", value: "#0000ff" },
//         { name: "Yellow", value: "#ffff00" },
//         { name: "Purple", value: "#800080" }
//     ]

//     // Handle color change
//     // event is there parameter
//     const handleColorChange = (event) => {
//         setColor(event.target.value);
//     };

//     console.log(color,"color");
    

//     // there has html part
//     return (
//         // start of fragment
//         <> 
//          <div>
//             <h2>Pick a color:</h2>
//             <select value={color} onChange={handleColorChange}>
//                 {colors.map((color) => (
//                     <option key={color.name} value={color.value}>
//                         {color.name}
//                     </option>
//                 ))}
//             </select>
//             <p>The selected color is: {color}</p>
//         </div>

//         <div style={{ marginTop: '20px',
//              width: '100px', 
//              height: '100px', 
//              backgroundColor: color,
//              border: '1px solid #000',
//              display: 'flex',
//              alignItems: 'center',
//              justifyContent: 'center'
//             }}
//              ></div>

//         </> // end of fragment
//     );
// }

///////////////////////// Another example to using color picker with useState////////////////////////////

// Create a button that displays seven different colors when clicked one by one using useState


import { useState } from "react";



export default function UseStateColorPick() {
  const [colorIndex, setColorIndex] = useState(0); // State to keep track of the current color index
  const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']; 
  // State to keep track of the previous color index

  const handleClick = () => {
    setColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
    //This function updates the colorIndex state to the next color in the array, wrapping around to the beginning if necessary.
    // The use of (prevIndex + 1) % colors.length ensures that when the last color is reached, the next click will return to the first color.
    // % is the modulus operator, which returns the remainder of a division operation.
    console.log(colorIndex);

  };



  return (
    <>
      <button onClick={handleClick}>Change Color</button>
      <div style={{ backgroundColor: colors[colorIndex], display: 'inline-block', padding: '10px', width: '100px', height: '100px' , }} />

      
      {/* <p>Current Color: {colors[colorIndex]}</p> */}
      {/* <p>Next Color: {colors[(colorIndex + 1) % colors.length]}</p> */}
      {/* explanation: % is used to wrap around the color array */}
      {/* <p>Previous Color: {colors[(colorIndex - 1 + colors.length) % colors.length]}</p>  */}
      {/* Previous color to be displayed correctly when colorIndex is 0 */}


    </>
  )
}

