import { useState } from "react";

export default function Increment() {
  // State for count
  const [count, setCount] = useState(0); // count is  (state) retrun a variable , setCount is (setState) function name, setCount is used to update the value of count
  // Count state
  // The current count value
  // The function to update the count value


  // Increment function
  const increment = () => { // increment is a function that increases the count
  if (count < 10) {

    setCount(count + 1); // setCount is used to update the value of count
  }else {
    alert("Count cannot exceed 10");
  }
}

  // Decrement function
  const decrement = () => { // decrement is a function that decreases the count
    if (count > 0) {
      setCount(count - 1); // setCount is used to update the value of count
    } else {
      alert("Count cannot be negative");
    }
  };

  // Render
  return (
    // start of fragment
    <> 
      <p>Count: {count}</p>
      <button onClick={increment}>+</button> {/*  increment is a function that increases the count */}
      <button onClick={decrement}>-</button> {/*  decrement is a function that decreases the count */}
    </> // end of fragment  
  );
}
